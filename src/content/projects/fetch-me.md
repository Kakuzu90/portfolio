---
name: FETCH ME
role: Full stack developer
summary: A booking platform that helps passengers find nearby drivers and follow the progress of a ride.
stack: [Laravel, Vue.js, MySQL]
featured: true
order: 2
flow:
  - label: Ride booking
    note: Passengers request a ride through the booking workflow in the Vue.js interface.
  - label: Driver matching
    note: Matching logic on the Laravel backend connects the passenger with a nearby driver.
  - label: Ride status
    note: Booking and ride-status changes stay coordinated across the passenger and driver workflows.
  - label: MySQL
    note: A MySQL database supports the booking, matching, and ride status features.
---

## Problem

Passengers needed an efficient way to request rides and connect with available drivers through a centralized booking platform.

## What I built

- Built the booking workflow and driver-passenger matching logic.
- Developed the backend and the user-facing application.

A Laravel backend and MySQL database support a Vue.js interface for ride booking, driver-passenger matching, and ride status updates.

## Engineering notes

- Kept booking and ride-status changes coordinated across passenger and driver workflows.

## Outcome

A ride-matching platform with booking workflows, driver-passenger matching, and ride status updates, giving passengers and drivers one place to coordinate a ride from request through completion.
