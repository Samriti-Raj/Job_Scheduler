#ifndef JOB_H
#define JOB_H

#include <string>

struct Job {
    std::string id;
    int deadline;
    int profit;

    Job(std::string i, int d, int p)
        : id(i), deadline(d), profit(p) {}
};

#endif
