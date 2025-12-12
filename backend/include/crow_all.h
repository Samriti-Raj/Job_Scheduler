#pragma once
// MiniCrow: header-only Crow-style microframework
// No Boost, No external deps
// Supports routing, JSON, CORS, Windows sockets

#include <string>
#include <unordered_map>
#include <functional>
#include <sstream>
#include <iostream>
#include <vector>

#ifdef _WIN32
#define _WINSOCK_DEPRECATED_NO_WARNINGS
#include <winsock2.h>
#include <ws2tcpip.h>
#pragma comment(lib, "ws2_32.lib")
#else
#include <unistd.h>
#include <arpa/inet.h>
#include <sys/socket.h>
#endif

namespace crow {

// ================= REQUEST / RESPONSE =================

struct request {
    std::string body;
};

struct response {
    std::string body;
    int code = 200;

    response() {}
    response(const std::string& b) : body(b) {}
};

// ================= MINIMAL JSON =================

namespace json {

struct wvalue {
    std::unordered_map<std::string, std::string> kv;

    std::string& operator[](const std::string& key) {
        return kv[key];
    }

    std::string dump() const {
        std::ostringstream os;
        os << "{";
        bool first = true;
        for (auto& p : kv) {
            if (!first) os << ",";
            os << "\"" << p.first << "\":\"" << p.second << "\"";
            first = false;
        }
        os << "}";
        return os.str();
    }
};

struct rvalue {
    struct job {
        std::string id, deadline, profit;
    };

    std::vector<job> jobs;

    static rvalue load(const std::string& s) {
        rvalue v;
        size_t pos = 0;

        while ((pos = s.find("{", pos)) != std::string::npos) {
            size_t end = s.find("}", pos);
            if (end == std::string::npos) break;

            std::string obj = s.substr(pos + 1, end - pos - 1);
            job j;

            auto parse = [&](const std::string& key) {
                size_t k = obj.find("\"" + key + "\"");
                if (k == std::string::npos) return std::string("");
                size_t c = obj.find(":", k);
                size_t q1 = obj.find("\"", c + 1);
                size_t q2 = obj.find("\"", q1 + 1);
                return obj.substr(q1 + 1, q2 - q1 - 1);
            };

            j.id = parse("id");
            j.deadline = parse("deadline");
            j.profit = parse("profit");

            v.jobs.push_back(j);
            pos = end + 1;
        }

        return v;
    }
};

} // namespace json

// ================= SIMPLE APP =================

class SimpleApp {
public:
    using Handler = std::function<response(const request&)>;

    void route(const std::string& path, Handler h) {
        routes[path] = h;
    }

    void port(int p) { _port = p; }

    void run() {
#ifdef _WIN32
        WSADATA wsa;
        WSAStartup(MAKEWORD(2,2), &wsa);
#endif

        int server_fd = socket(AF_INET, SOCK_STREAM, 0);

        sockaddr_in addr{};
        addr.sin_family = AF_INET;
        addr.sin_port = htons(_port);
        addr.sin_addr.s_addr = INADDR_ANY;

        bind(server_fd, (sockaddr*)&addr, sizeof(addr));
        listen(server_fd, 10);

        std::cout << "MiniCrow running on http://localhost:" << _port << "\n";

        while (true) {
            int client = accept(server_fd, nullptr, nullptr);

            char buffer[4096] = {0};
            recv(client, buffer, sizeof(buffer), 0);
            std::string req_str(buffer);

            // -------- Parse request body safely --------
            request req;
            size_t header_end = req_str.find("\r\n\r\n");
            if (header_end != std::string::npos && header_end + 4 <= req_str.size())
                req.body = req_str.substr(header_end + 4);
            else
                req.body = "";

            // -------- Parse path --------
            std::string path = "/";
            size_t p1 = req_str.find(" ");
            if (p1 != std::string::npos) {
                size_t p2 = req_str.find(" ", p1 + 1);
                if (p2 != std::string::npos)
                    path = req_str.substr(p1 + 1, p2 - p1 - 1);
            }

            // -------- HANDLE CORS PREFLIGHT --------
            if (req_str.rfind("OPTIONS", 0) == 0) {
                std::string http =
                    "HTTP/1.1 200 OK\r\n"
                    "Access-Control-Allow-Origin: *\r\n"
                    "Access-Control-Allow-Methods: POST, GET, OPTIONS\r\n"
                    "Access-Control-Allow-Headers: Content-Type\r\n"
                    "Content-Length: 0\r\n\r\n";

                send(client, http.c_str(), http.size(), 0);

#ifdef _WIN32
                closesocket(client);
#else
                close(client);
#endif
                continue;
            }

            // -------- Route handling --------
            response resp("Not Found");
            if (routes.count(path))
                resp = routes[path](req);

            // -------- Send response with CORS --------
            std::string http =
                "HTTP/1.1 200 OK\r\n"
                "Content-Type: application/json\r\n"
                "Access-Control-Allow-Origin: *\r\n"
                "Access-Control-Allow-Methods: POST, GET, OPTIONS\r\n"
                "Access-Control-Allow-Headers: Content-Type\r\n\r\n" +
                resp.body;

            send(client, http.c_str(), http.size(), 0);

#ifdef _WIN32
            closesocket(client);
#else
            close(client);
#endif
        }
    }

private:
    std::unordered_map<std::string, Handler> routes;
    int _port = 8080;
};

} // namespace crow

// ================= ROUTE MACRO =================
#define CROW_ROUTE(app, path) app.route(path, [&](const crow::request& req)
