#pragma once
namespace lanes {
    constexpr int count = 8;
    constexpr int all = (1 << count) - 1;
    constexpr const char* names[] = {"Piano","Tenor","Brass","Pad","Drone","Mallets","Bass","Drums"};
    constexpr int portBase = 0x534a0000;
}
