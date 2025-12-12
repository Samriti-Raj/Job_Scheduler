#include "Scheduler.h"
#include <algorithm>

void Scheduler::addJob(std::string id, int d, int p) {
    jobs.emplace_back(id, d, p);
}

void Scheduler::scheduleJobs() {

    std::sort(jobs.begin(), jobs.end(),
        [](const Job& a, const Job& b) {
            return a.profit > b.profit;
        });

    int maxDeadline = 0;
    for (auto& j : jobs) maxDeadline = std::max(maxDeadline, j.deadline);

    scheduled.assign(maxDeadline + 1, "");

    for (auto& job : jobs) {
        for (int t = job.deadline; t > 0; t--) {
            if (scheduled[t] == "") {
                scheduled[t] = job.id;
                break;
            }
        }
    }
}

std::vector<std::string> Scheduler::getOptimalOrder() const {
    std::vector<std::string> order;

    for (int i = 1; i < scheduled.size(); i++) {
        if (scheduled[i] != "") order.push_back(scheduled[i]);
    }

    return order;
}

int Scheduler::getTotalProfit() const {
    int profit = 0;

    for (auto& scheduledId : getOptimalOrder()) {
        for (auto& j : jobs)
            if (j.id == scheduledId)
                profit += j.profit;
    }

    return profit;
}
