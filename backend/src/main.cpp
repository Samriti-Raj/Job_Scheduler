#include "../include/crow_all.h"
#include "../include/Scheduler.h"
#include <string>

int main() {
    crow::SimpleApp app;

    // Fix: CROW_ROUTE needs proper syntax - the macro already includes the lambda start
    CROW_ROUTE(app, "/schedule") {
        // Parse the JSON from request body
        auto data = crow::json::rvalue::load(req.body);

        Scheduler sched;

        // Add all jobs from the parsed data
        for (const auto& j : data.jobs) {
            sched.addJob(
                j.id,
                std::stoi(j.deadline),
                std::stoi(j.profit)
            );
        }

        // Run the scheduling algorithm
        sched.scheduleJobs();

        // Build the response
        crow::json::wvalue result;

        std::string orderStr;
        for (const auto& id : sched.getOptimalOrder()) {
            orderStr += id + ",";
        }
        if (!orderStr.empty()) orderStr.pop_back();

        result["order"] = orderStr;
        result["profit"] = std::to_string(sched.getTotalProfit());

        return crow::response(result.dump());
    }); // Closing parenthesis for the route() call, then semicolon

    app.port(8080);
    app.run();
    
    return 0;
}