---
name: Teacher Document Review System
role: System designer and backend developer
summary: A central workspace for submitting, reviewing, revising, and approving educational documents.
stack: [Laravel]
featured: true
order: 1
flow:
  - label: Submission
    note: Teachers submit documents into one system instead of separate channels.
  - label: Reviewer feedback
    note: Reviewers leave comments and request changes, and each revision is tracked.
  - label: Approval stages
    note: Documents move through defined approval stages.
  - label: Notifications
    note: Status notifications tell submitters and reviewers when a document changes state.
  - label: Status history
    note: A recorded status history lets reviewers and submitters follow each document through its review lifecycle.
---

## Problem

Educational organizations needed a centralized platform for document submissions, reviews, comments, approvals, and revision tracking. Reviews were difficult to coordinate when submissions, feedback, revisions, and approvals lived in separate places.

## What I built

- Designed the document review and approval workflow.
- Implemented the backend flows for submissions, feedback, approvals, notifications, and status tracking.

The system is a Laravel application organized around document submissions, reviewer feedback, approval stages, notifications, and status history.

## Engineering notes

- Structured the workflow so reviewers and submitters can follow each document through its review lifecycle.

## Outcome

A document management workflow with submissions, reviewer feedback, approval pipelines, notifications, and status tracking, so each document's current status is easier to understand.
