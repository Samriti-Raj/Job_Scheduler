
#ifndef SCHEDULER_H
#define SCHEDULER_H

#include "Job.h"
#include <vector>
#include <string>

class Scheduler {
private:
    std::vector<Job> jobs;
    std::vector<std::string> scheduled;

public:
    void addJob(std::string id, int d, int p);
    void scheduleJobs();
    std::vector<std::string> getOptimalOrder() const;
    int getTotalProfit() const;
};

#endif
