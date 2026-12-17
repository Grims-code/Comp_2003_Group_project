#include <iostream>
#include <string>
#include <vector>
#include <algorithm>

using namespace std;


struct Booking {
    int start;
    int end;
};


struct Room {
    int roomNumb;              
    int building;              
    string roomName;               
    vector<Booking> bookings;  
};


struct RoomFilters {
    int roomNumb = -1;        
    int building = -1;         
    int availableFrom = -1;   
    int availableTo = -1;      
};


// Gets all rooms from the database
vector<Room> getAllRooms() {
    vector<Room> rooms;
	// laod real data from the database here, e.g. using SQL queries
    rooms.push_back({ 101, 1, "1-101", {{540, 600}} });   // booked 9:00-10:00
    rooms.push_back({ 201, 2, "2-201", {{720, 780}} });   // booked 12:00-13:00
	// add more rooms as needed
	// change to have allowed time slots for each room, e.g. 8:00-18:00, and check against that as well
	// allow for user input to be in hours and minutes, and convert to minutes since midnight for comparison
    return rooms;
}


bool isBookedBetween(const Room& room, int start, int end) {
    for (const Booking& booking : room.bookings) {
        // stops overlapping of time slots 
        if (booking.start < end && booking.end > start) {
            return true;
        }
    }
    return false;
}


vector<Room> filterRooms(const RoomFilters& filters) {
    vector<Room> matchingRooms;

    // Check the time slot is valid
    if (filters.availableFrom != -1 && filters.availableTo != -1 &&
        filters.availableFrom >= filters.availableTo) {
        cout << "End time must be after start time" << endl;
        return matchingRooms;   // return nothing
    }

    vector<Room> allRooms = getAllRooms();

    for (const Room& room : allRooms) {
        bool keep = true;

        // Filter by room number
        if (filters.roomNumb != -1 && room.roomNumb != filters.roomNumb) {
            keep = false;
        }

        // Filter by building
        if (filters.building != -1 && room.building != filters.building) {
            keep = false;
        }

        // Filter by availability
        if (filters.availableFrom != -1 && filters.availableTo != -1 &&
            isBookedBetween(room, filters.availableFrom, filters.availableTo)) {
            keep = false;
        }

        if (keep) {
            matchingRooms.push_back(room);
        }
    }

    // Sort matchingRooms by name / room ID
    sort(matchingRooms.begin(), matchingRooms.end(),
        [](const Room& a, const Room& b) {
            return a.roomName < b.roomName;
        });

    return matchingRooms;
}


int readUserInput(const string& prompt) {
    while (true) {
        cout << prompt;
        string line;
        if (!getline(cin, line)) return -1;   // input ended
        if (line.empty()) return -1;

        try {
            size_t used = 0;
            int value = stoi(line, &used);
			//helps stop the user from entering a number plus letters or negative
            if (used == line.size() && value >= 0) {
                return value;
            }
        }
        catch (const exception&) {
            
        }

        cout << "Please enter a whole number, or leave it blank." << endl;
    }
}

int main() {
    RoomFilters filters;

    cout << "Leave a field blank to skip that filter." << endl;
    filters.roomNumb = readUserInput("Room number: ");
    filters.building = readUserInput("Building number: ");
    filters.availableFrom = readUserInput("Available from (minutes since midnight): ");
    filters.availableTo = readUserInput("Available to (minutes since midnight): ");

    vector<Room> results = filterRooms(filters);

    if (results.empty()) {
        cout << "No rooms match your search" << endl;
    }
    else {
        for (const Room& room : results) {
            cout << "Room " << room.roomName
                << " (number " << room.roomNumb
                << "), Building " << room.building << endl;
        }
    }

    return 0;
}