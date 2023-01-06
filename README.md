# Speed Dating

## Participants

- albe2003
  - studid:
    - albe2003
  - emails:
    - albe2003@student.miun.se
- anby2001
  - studid:
    - anby2001
  - emails:
    - anby2001@student.miun
    - anton_bystrom@hotmail.com
- rabi2000
  - studid:
    - rabi2000
  - emails:
    - rabi2000@student.miun.se
- Emil Sivertsson
  - studid:
    - emsi1701
  - emails:
    - emsi1701@student.miun.se
- sven2000
  - studid:
    - sven2000
  - emails:
    - sven2000@student.miun.se
    - sven@raswill.se

## Non-code participation

### Meetings

Meetings held: 16
Meetings with product owner: 3
Total: 19

| name      | meetings |
|-----------|----------|
| Alexander | 18       |
| Anton     | 19       |
| Rama      | 13       |
| Emil      | 18       |
| sven      | 18       |

## Code participation

### Cards

Here we can see the total number of cards that has been completed by any one person.
If a card does not have a given name, then that card is for example a discussion-card.

These cards have the status COMPLETED, and have been moved to the completed-queue. Different people
have created different number of cards. As an example a patch-card that is used to quickly fix
something that comes up during development have a very quick lifetime, and increases the number of
cards completed.

| name                     | total completed cards |
| -                        | :-:                   |
| Alexander Berglund       | 5                     |
|                          | 1                     |
| Rama Bito                | 5                     |
| Emil Sivertsson          | 3                     |
| Anton Byström            | 22                    |
| Sven Englsperger Raswill | 25                    |
| total                    | 61                    |

#### Sprint 1

Here are the total number of cards completed by a person during sprint 1

| name                     | sprint1 completed cards |
| -                        | :-:                     |
| Alexander Berglund       | 2                       |
| Rama Bito                | 2                       |
| Emil Sivertsson          | 2                       |
| Anton Byström            | 7                       |
| Sven Englsperger Raswill | 4                       |
| total                    | 17                      |

#### Sprint 2

Here are the total number of cards completed by a person during sprint 2

| name                     | sprint2 completed cards |
| -                        | :-:                     |
| Alexander Berglund       | 2                       |
| Rama Bito                | 1                       |
| Anton Byström            | 12                      |
| Sven Englsperger Raswill | 18                      |
| total                    | 33                      |

### Based on Git

- No merges are counted
- Some doubles can come up, due to how git handles the usage of email
- Information taken 2023-01-05 from branch main

### Git Commits

Information taken from:
  `git shortlog -sne --no-merges`



| name          | commits |
| -             | :-:     |
| rabi2000      | 4       |
| anby2001      | 129     |
| sven2000      | 235     |
| albe2003      | 80      |
| emsi1701      | 17      |

### Git Lines

Information taken from command:
  `git log --author=<name> --no-merges --pretty=tformat: --numstat`

| name                      | added | deleted | added - deleted | deleted / added |
| -                         | :-:   | :-:     | :-:             | :-:             |
| albe2003@student.miun.se  | 2437  | 1831    | 606             | 1 : 0.751334    |
| anby2001@student.miun.se  | 1789  | 587     | 1202            | 1 : 0.328116    |
| anton_bystrom@hotmail.com | 4145  | 2512    | 1633            | 1 : 0.606031    |
| emsi1701@student.miun.se  | 437   | 664     | -227            | 1 : 1.51945     |
| rabi2000@student.miun.se  | 553   | 79      | 474             | 1 : 0.142857    |
| sven@raswill.se           | 8271  | 4876    | 3395            | 1 : 0.58953     |

The reason for the strange number for emsi1701 is due to a very large removal of code of a common
component, that everyone did, but for some reason only affected emsi. We believe this is due to his
change being merged first.

\pagebreak

## Testing

### Individual Testing

During the duration of the sprints, each component has been tested by the developers, and
second-tested again by both other developers, and by people around the developers.

Each feature has been developed with the heuristics in mind, and have all been discussed in relation
to how the feature might be used by a user.

We have also tested the entire application together as a group to check for any inconsitensies, and
to ensure that the application works like we want it to. Overall we feel that we are very happy with
our results.

\pagebreak

# Appendage

## Pages worked on by person

### albe2003

| file | added | removed |
| - | - | - |
| speed-dating/src/app/components/display-events/event-row/event-row.component.css | 86 | 12 |
| speed-dating/src/app/components/user/meeting-table/meeting-table.component.spec.ts | 23 | 0 |
| speed-dating/src/app/components/login/login.component.css | 42 | 0 |
| speed-dating/src/app/components/display-events/event-row/event-row.component.ts | 110 | 14 |
| speed-dating/src/app/components/organizer/flagged/flagged.component.spec.ts | 23 | 0 |
| speed-dating/src/app/components/organizer/create-event/create-event.component.ts | 101 | 30 |
| speed-dating/src/app/components/display-events/display-events.component.ts | 103 | 48 |
| speed-dating/src/app/components/user/profile-info/profile-info.component.spec.ts | 23 | 0 |
| speed-dating/angular.json | 3 | 0 |
| speed-dating/src/app/components/user/register/register.component.spec.ts | 23 | 0 |
| speed-dating/src/app/components/organizer/flagged/flagged.component.ts | 15 | 0 |
| speed-dating/src/app/components/display-events/event-row/event-row.component.html | 70 | 38 |
| speed-dating/src/app/components/user/meeting-table/meeting-table.component.html | 5 | 1 |
| API/routes/socket.js | 11 | 13 |
| speed-dating/src/app/components/user/meeting-info/meeting-info.component.ts | 15 | 0 |
| speed-dating/src/app/components/user/interests/interests.component.html | 1 | 0 |
| speed-dating/src/app/components/organizer/create-event/create-event.component.css | 55 | 15 |
| speed-dating/src/app/components/organizer/participant-info/participant-info.component.spec.ts | 23 | 0 |
| speed-dating/src/app/app-routing.module.ts | 19 | 24 |
| speed-dating/src/app/components/organizer/org-start-page/org-start-page.component.html | 26 | 9 |
| speed-dating/src/app/components/user/display-meetings/display-meetings.component.spec.ts | 23 | 0 |
| speed-dating/src/app/components/user/register/register.component.ts | 15 | 0 |
| speed-dating/src/test.ts | 0 | 24 |
| speed-dating/src/app/components/organizer/create-event/create-event.component.spec.ts | 23 | 0 |
| speed-dating/src/app/components/user/profile-info/profile-info.component.ts | 15 | 0 |
| speed-dating/src/app/components/user/register/register.component.html | 1 | 0 |
| speed-dating/src/app/pipes/chunk.pipe.spec.ts | 8 | 0 |
| speed-dating/src/app/components/user/meeting-table/meeting-table.component.ts | 19 | 1 |
| speed-dating/src/app/components/organizer/table-info/table-info.component.spec.ts | 23 | 0 |
| speed-dating/src/app/components/display-events/display-events.component.html | 55 | 47 |
| speed-dating/src/app/components/login/login.component.html | 12 | 0 |
| speed-dating/src/app/pipes/chunk.pipe.ts | 15 | 0 |
| speed-dating/src/app/Tables/table-list/table-list.component.css | 4 | 0 |
| speed-dating/src/app/components/organizer/org-start-page/org-start-page.component.ts | 43 | 10 |
| API/routes/Profile.js | 19 | 12 |
| API/modules/Event.js | 2 | 1 |
| speed-dating/src/app/components/organizer/table-info/table-info.component.ts | 15 | 0 |
| speed-dating/src/app/components/organizer/create-event/create-event.component.html | 52 | 23 |
| speed-dating/src/app/app.module.ts | 54 | 37 |
| speed-dating/src/app/components/user/meeting-info/meeting-info.component.spec.ts | 23 | 0 |
| speed-dating/src/app/components/user/interests/interests.component.spec.ts | 23 | 0 |
| speed-dating/src/app/components/user/meeting-table/meeting-table.component.css | 13 | 0 |
| speed-dating/src/app/components/organizer/org-start-page/org-start-page.component.css | 8 | 0 |
| speed-dating/src/app/Interfaces/Event.ts | 2 | 1 |
| speed-dating/src/styles.css | 39 | 4 |
| API/routes/Event.js | 102 | 43 |
| speed-dating/src/app/components/organizer/org-start-page/org-start-page.component.spec.ts | 23 | 0 |
| speed-dating/src/app/components/user/profile-info/profile-info.component.html | 1 | 0 |
| speed-dating/src/app/app.component.html | 11 | 490 |
| speed-dating/.browserslistrc | 0 | 32 |
| speed-dating/src/app/components/login/login.component.spec.ts | 23 | 0 |
| speed-dating/src/app/components/user/interests/interests.component.ts | 15 | 0 |
| speed-dating/src/app/components/login/login.component.ts | 19 | 4 |
| speed-dating/src/app/components/organizer/participant-info/participant-info.component.ts | 15 | 0 |
| speed-dating/src/app/components/organizer/table-info/table-info.component.html | 1 | 0 |
| speed-dating/src/app/components/organizer/flagged/flagged.component.html | 1 | 0 |
| speed-dating/src/app/components/organizer/participant-info/participant-info.component.html | 1 | 0 |
| speed-dating/tsconfig.json | 6 | 4 |
| speed-dating/src/app/components/user/meeting-info/meeting-info.component.html | 1 | 0 |
| speed-dating/src/app/components/display-events/display-events.component.css | 30 | 12 |
| speed-dating/src/app/components/display-events/event-row/event-row.component.spec.ts | 23 | 0 |

### anby2001

| file | added | removed |
| - | - | - |
| speed-dating/src/app/components/user/profile-image/profile-image.component.html | 19 | 9 |
| speed-dating/src/app/Tables/table-template/table-template.component.html | 4 | 0 |
| speed-dating/src/app/components/{ | 2 | 1 |
| speed-dating/src/app/components/user/rate-meeting/rate-meeting.component.spec.ts | 23 | 0 |
| speed-dating/src/app/components/user/my-profile/my-profile.component.css | 104 | 38 |
| speed-dating/src/app/components/user/profile-image/profile-image.component.css | 59 | 19 |
| speed-dating/angular.json | 2 | 0 |
| speed-dating/src/app/components/user/profile-image/profile-image.component.spec.ts | 23 | 0 |
| speed-dating/src/app/components/user/my-profile/my-profile.component.ts | 102 | 32 |
| speed-dating/src/app/components/user/meeting-info/meeting-info.component.ts | 37 | 13 |
| speed-dating/src/app/components/user/share-contact/share-contact.component.html | 18 | 10 |
| speed-dating/src/app/components/user/interests/interests.component.html | 12 | 7 |
| speed-dating/src/app/components/image-upload/image-upload.component.ts | 112 | 21 |
| speed-dating/src/app/components/user/show-matches/show-matches.component.ts | 63 | 14 |
| speed-dating/src/app/components/image-upload/image-upload.component.css | 79 | 11 |
| speed-dating/src/app/app-routing.module.ts | 32 | 19 |
| speed-dating/src/app/components/user/rate-meeting/rate-meeting.component.ts | 150 | 34 |
| speed-dating/src/app/components/image-upload/image-upload.component.html | 39 | 6 |
| speed-dating/src/app/components/user/profile-image/profile-image.component.ts | 43 | 17 |
| speed-dating/src/app/Tables/table-template/table-template.component.spec.ts | 23 | 0 |
| speed-dating/src/app/components/user/meeting-info/meeting-info.component.css | 82 | 38 |
| speed-dating/src/app/components/user/share-contact/share-contact.component.ts | 107 | 28 |
| API/routes/Date-results.js | 11 | 12 |
| speed-dating/src/app/Tables/table-template/table-template.component.ts | 28 | 0 |
| speed-dating/src/app/components/user/show-matches/show-matches.component.spec.ts | 23 | 0 |
| speed-dating/src/app/components/user/show-matches/show-matches.component.html | 11 | 2 |
| API/routes/Profile.js | 3 | 4 |
| speed-dating/src/app/components/user/share-contact/share-contact.component.spec.ts | 23 | 0 |
| speed-dating/src/app/Tables/display-tables/display-tables.component.ts | 0 | 2 |
| speed-dating/src/app/app.module.ts | 64 | 47 |
| speed-dating/src/app/components/user/show-matches/show-matches.component.css | 42 | 4 |
| speed-dating/src/app/components/user/rate-meeting/rate-meeting.component.html | 33 | 9 |
| speed-dating/src/app/components/user/rate-meeting/rate-meeting.component.css | 97 | 34 |
| speed-dating/src/app/Interfaces/Event.ts | 12 | 1 |
| speed-dating/src/styles.css | 36 | 14 |
| speed-dating/src/app/components/user/share-contact/share-contact.component.css | 30 | 12 |
| API/routes/Event.js | 45 | 7 |
| speed-dating/src/app/app.component.html | 5 | 12 |
| speed-dating/src/app/components/user/interests/interests.component.css | 55 | 30 |
| speed-dating/src/app/components/user/interests/interests.component.ts | 8 | 3 |
| speed-dating/src/index.html | 3 | 0 |
| speed-dating/src/app/components/user/meeting-info/meeting-info.component.html | 53 | 38 |
| speed-dating/src/app/components/user/my-profile/my-profile.component.html | 56 | 23 |
| API/test/test_routes.http | 825 | 426 |
| API/constants.js | 22 | 3 |
| speed-dating/src/app/components/user/user-meeting-page/user-meeting-page.component.css | 16 | 0 |
| speed-dating/src/app/components/display-events/event-row/event-row.component.ts | 3 | 8 |
| API/modules/Profile.js | 39 | 17 |
| speed-dating/src/app/components/display-events/display-events.component.ts | 20 | 14 |
| speed-dating/src/app/components/user/my-profile/my-profile.component.css | 21 | 2 |
| API/testData.js | 114 | 15 |
| speed-dating/src/app/components/user/event-page/event-page.component.html | 35 | 10 |
| speed-dating/src/app/components/user/my-profile/my-profile.component.ts | 65 | 34 |
| speed-dating/src/app/components/user/meeting-info/meeting-info.component.ts | 31 | 23 |
| API/.aws/credentials | 3 | 0 |
| speed-dating/src/app/components/user/share-contact/share-contact.component.html | 6 | 3 |
| speed-dating/src/app/components/user/interests/interests.component.html | 7 | 1 |
| speed-dating/src/app/components/user/event-page/event-page.component.spec.ts | 23 | 0 |
| speed-dating/src/app/components/image-upload/image-upload.component.ts | 75 | 15 |
| API/services/image-upload.js | 53 | 15 |
| speed-dating/src/app/components/user/show-matches/show-matches.component.ts | 6 | 8 |
| speed-dating/src/app/components/image-upload/image-upload.component.css | 33 | 6 |
| speed-dating/src/app/app-routing.module.ts | 29 | 28 |
| speed-dating/src/app/_connections/connection.ts | 2 | 1 |
| API/routes/Meeting.js | 130 | 39 |
| speed-dating/src/app/components/user/rate-meeting/rate-meeting.component.ts | 100 | 89 |
| speed-dating/src/app/components/image-upload/image-upload.component.html | 19 | 11 |
| API/index.js | 58 | 17 |
| speed-dating/src/app/components/user/event-page/event-page.component.css | 42 | 12 |
| speed-dating/src/app/components/user/profile-info/profile-info.component.ts | 4 | 1 |
| speed-dating/src/app/service/_connections/connection.ts | 9 | 53 |
| speed-dating/src/app/components/user/meeting-info/meeting-info.component.css | 6 | 1 |
| speed-dating/src/app/components/user/share-contact/share-contact.component.ts | 31 | 38 |
| API/routes/Date-results.js | 122 | 130 |
| speed-dating/src/app/service/image.service.ts | 35 | 8 |
| speed-dating/src/app/Interfaces/Meeting.ts | 12 | 4 |
| API/routes/images.js | 24 | 3 |
| speed-dating/src/app/constants.ts | 51 | 30 |
| speed-dating/src/app/components/user/event-page/event-page.component.ts | 109 | 10 |
| API/.aws/config | 3 | 0 |
| API/routes/Profile.js | 201 | 68 |
| API/modules/Event.js | 28 | 11 |
| speed-dating/src/app/service/image.service.spec.ts | 16 | 0 |
| speed-dating/src/app/app.module.ts | 17 | 11 |
| speed-dating/src/app/components/user/show-matches/show-matches.component.css | 1 | 5 |
| speed-dating/src/app/components/user/rate-meeting/rate-meeting.component.html | 7 | 16 |
| speed-dating/src/app/components/user/user-meeting-page/user-meeting-page.component.ts | 1 | 0 |
| speed-dating/src/app/components/user/rate-meeting/rate-meeting.component.css | 25 | 2 |
| API/modules/Meeting.js | 41 | 15 |
| speed-dating/src/styles.css | 5 | 11 |
| speed-dating/src/app/components/user/share-contact/share-contact.component.css | 13 | 7 |
| API/routes/Event.js | 122 | 56 |
| speed-dating/src/app/components/user/profile-info/profile-info.component.html | 0 | 1 |
| speed-dating/src/app/app.component.html | 3 | 484 |
| speed-dating/src/app/components/user/user-meeting-page/user-meeting-page.component.html | 9 | 6 |
| database | 644 | 0 |
| API/test/test_modules.js | 159 | 122 |
| speed-dating/src/app/Interfaces/Profile.ts | 1 | 0 |
| speed-dating/src/app/components/file-input/file-input.component.spec.ts | 23 | 0 |
| speed-dating/src/app/components/login/login.component.ts | 5 | 2 |
| speed-dating/src/app/components/user/meeting-info/meeting-info.component.html | 4 | 1 |
| speed-dating/src/app/components/user/my-profile/my-profile.component.html | 45 | 19 |
| speed-dating/src/app/Interfaces/DateResult.ts | 0 | 9 |
| API/test/test_socket.js | 2 | 1 |

### emsi1701

| file | added | removed |
| - | - | - |
| speed-dating/src/app/components/login/login.component.ts | 67 | 31 |
| speed-dating/src/app/app/login-form/login-form.component.spec.ts | 23 | 0 |
| speed-dating/src/app/app.component.html | 3 | 478 |
| speed-dating/src/app/app/login-form/login-form.component.ts | 95 | 35 |
| speed-dating/src/app/app/login-form/login-form.component.html | 25 | 13 |
| speed-dating/src/app/matchmaking.ts | 140 | 30 |
| speed-dating/angular.json | 3 | 0 |
| speed-dating/src/app/app.module.ts | 6 | 2 |

### rabi2000

| file | added | removed |
| - | - | - |
| speed-dating/src/app/components/user/register/register.component.ts | 20 | 16 |
| speed-dating/src/app/components/organizer/participant-info/participant-info.component.html | 62 | 1 |
| speed-dating/src/app/components/user/register/register.component.css | 57 | 0 |
| speed-dating/src/app/components/user/register/register.component.html | 54 | 53 |
| speed-dating/src/app/components/organizer/participant-info/participant-info.component.ts | 66 | 2 |
| speed-dating/src/app/components/organizer/participant-info/participant-info.component.css | 61 | 0 |

### sven2000

| file | added | removed |
| - | - | - |
| speed-dating/src/app/components/display-events/event-row/event-row.component.css | 10 | 6 |
| API/test/test_routes.http | 30 | 9 |
| speed-dating/src/app/service/Socket/Codes.ts | 18 | 3 |
| speed-dating/src/app/service/Socket/Message.ts | 10 | 26 |
| API/constants.js | 2 | 1 |
| speed-dating/src/app/components/user/user-meeting-page/user-meeting-page.component.css | 49 | 13 |
| speed-dating/src/app/service/Socket/interface.ts | 3 | 0 |
| speed-dating/src/app/components/login/login.component.css | 14 | 45 |
| speed-dating/src/app/components/display-events/event-row/event-row.component.ts | 6 | 4 |
| speed-dating/src/app/components/user/register/register.component.css | 0 | 14 |
| speed-dating/src/polyfills.ts | 53 | 0 |
| speed-dating/src/app/Tables/Tables.ts | 12 | 1 |
| speed-dating/src/app/Tables/display-tables/display-tables.component.html | 7 | 3 |
| speed-dating/src/app/components/organizer/create-event/create-event.component.ts | 31 | 20 |
| speed-dating/src/app/components/display-events/display-events.component.ts | 24 | 27 |
| speed-dating/src/app/components/user/my-profile/my-profile.component.css | 0 | 30 |
| speed-dating/src/app/components/my-profile.component.spec.ts | 37 | 0 |
| speed-dating/src/app/components/user/profile-image/profile-image.component.css | 28 | 33 |
| speed-dating/angular.json | 101 | 0 |
| speed-dating/src/app/components/display-events/event-row/event-row.component.html | 46 | 15 |
| speed-dating/tsconfig.app.json | 15 | 0 |
| API/routes/socket.js | 136 | 78 |
| speed-dating/src/app/Tables/table-list/table-list.component.html | 37 | 15 |
| speed-dating/src/app/DateResult.ts | 8 | 0 |
| speed-dating/src/app/components/user/meeting-info/meeting-info.component.ts | 23 | 28 |
| speed-dating/src/app/components/user/share-contact/share-contact.component.html | 2 | 4 |
| speed-dating/src/app/components/my-profile.component.ts | 41 | 8 |
| speed-dating/src/app/Tables/table-list/table-list.component.spec.ts | 23 | 0 |
| speed-dating/src/app/components/image-upload/image-upload.component.css | 3 | 12 |
| speed-dating/src/app/app-routing.module.ts | 47 | 22 |
| speed-dating/src/environments/environment.prod.ts | 3 | 0 |
| speed-dating/src/app/_connections/connection.ts | 281 | 81 |
| API/routes/Meeting.js | 148 | 108 |
| speed-dating/src/app/components/user/rate-meeting/rate-meeting.component.ts | 78 | 75 |
| speed-dating/src/app/components/image-upload/image-upload.component.html | 3 | 6 |
| API/index.js | 21 | 19 |
| speed-dating/src/app/Meeting.ts | 10 | 0 |
| speed-dating/src/test.ts | 26 | 0 |
| speed-dating/src/app/components/user/register/register.component.ts | 90 | 30 |
| speed-dating/src/environments/environment.ts | 16 | 0 |
| speed-dating/src/app/service/_connections/connection.ts | 69 | 26 |
| API/Socket/socket.js | 411 | 232 |
| speed-dating/src/app/components/organizer/meeting-page/meeting-page.component.html | 16 | 30 |
| speed-dating/src/app/components/user/register/register.component.html | 167 | 96 |
| speed-dating/.vscode/launch.json | 20 | 0 |
| speed-dating/src/app/User/User.ts | 12 | 0 |
| speed-dating/src/app/components/organizer/table-info/table-info.component.spec.ts | 0 | 23 |
| speed-dating/src/app/Tables/display-tables/display-tables.component.css | 16 | 10 |
| speed-dating/src/app/Tables/display-tables/display-tables.component.spec.ts | 23 | 0 |
| API/routes/Date-results.js | 72 | 63 |
| speed-dating/src/app/components/display-events/display-events.component.html | 6 | 1 |
| speed-dating/tsconfig.spec.json | 18 | 0 |
| speed-dating/src/app/components/login/login.component.html | 11 | 9 |
| speed-dating/src/app/components/user/user-meeting-page/user-meeting-page.component.spec.ts | 23 | 0 |
| speed-dating/.projections.json | 5 | 1 |
| speed-dating/src/main.ts | 12 | 0 |
| speed-dating/.editorconfig | 16 | 0 |
| speed-dating/src/app/Interfaces/Meeting.ts | 1 | 0 |
| API/routes/images.js | 1 | 2 |
| speed-dating/src/app/constants.ts | 3 | 0 |
| speed-dating/src/app/components/my-profile.component.html | 7 | 0 |
| speed-dating/src/app/Tables/table-list/table-list.component.css | 13 | 2 |
| speed-dating/src/app/matchmaking.ts | 28 | 15 |
| speed-dating/src/app/components/organizer/org-start-page/org-start-page.component.ts | 11 | 8 |
| API/routes/Profile.js | 129 | 96 |
| speed-dating/src/app/components/organizer/org-event-page/org-event-page.component.ts | 381 | 53 |
| speed-dating/src/app/app.component.spec.ts | 35 | 0 |
| API/modules/Event.js | 24 | 10 |
| speed-dating/src/app/components/organizer/table-info/table-info.component.ts | 0 | 15 |
| speed-dating/README.md | 27 | 0 |
| speed-dating/.vscode/extensions.json | 4 | 0 |
| speed-dating/src/app/Tables/Table.ts | 9 | 3 |
| speed-dating/src/app/Tables/display-tables/display-tables.component.ts | 276 | 50 |
| README.md | 313 | 146 |
| speed-dating/src/app/components/organizer/org-meeting-page/org-meeting-page.component.ts | 825 | 622 |
| speed-dating/src/app/app.module.ts | 49 | 18 |
| speed-dating/src/app/components/user/rate-meeting/rate-meeting.component.html | 60 | 28 |
| speed-dating/src/app/components/organizer/org-meeting-page/org-meeting-page.component.html | 470 | 352 |
| speed-dating/src/app/{ | 4 | 3 |
| speed-dating/src/app/Interfaces/Event.ts | 12 | 3 |
| speed-dating/src/app/service/Socket/socket.ts | 162 | 104 |
| speed-dating/src/app/components/user/user-meeting-page/user-meeting-page.component.ts | 327 | 124 |
| speed-dating/src/app/components/user/rate-meeting/rate-meeting.component.css | 0 | 8 |
| speed-dating/src/app/components/organizer/org-event-page/org-event-page.component.css | 40 | 4 |
| speed-dating/.vscode/tasks.json | 42 | 0 |
| speed-dating/src/styles.css | 195 | 43 |
| speed-dating/src/app/Socket/Message.ts | 18 | 0 |
| speed-dating/src/app/components/user/share-contact/share-contact.component.css | 0 | 4 |
| speed-dating/src/app/Event.ts | 9 | 0 |
| speed-dating/src/app/components/organizer/org-event-page/org-event-page.component.html | 253 | 150 |
| API/routes/Event.js | 186 | 165 |
| speed-dating/src/app/app.component.html | 507 | 516 |
| speed-dating/src/app/components/user/user-meeting-page/user-meeting-page.component.html | 135 | 79 |
| speed-dating/.browserslistrc | 16 | 0 |
| speed-dating/src/app/components/organizer/meeting-page/meeting-page.component.ts | 49 | 92 |
| speed-dating/src/app/Interfaces/Profile.ts | 5 | 3 |
| speed-dating/src/app/Tables/table-list/table-list.component.ts | 472 | 173 |
| speed-dating/src/app/components/organizer/org-event-page/org-event-page.component.spec.ts | 23 | 0 |
| speed-dating/src/app/components/login/login.component.ts | 3 | 5 |
| speed-dating/src/app/Socket/socket.ts | 135 | 70 |
| speed-dating/src/index.html | 13 | 0 |
| API/test/test_something.js | 7 | 0 |
| speed-dating/src/app/components/organizer/org-meeting-page/org-meeting-page.component.css | 85 | 55 |
| speed-dating/src/app/components/organizer/participant-info/participant-info.component.ts | 0 | 5 |
| speed-dating/src/app/app.component.ts | 71 | 73 |
| speed-dating/src/app/components/organizer/table-info/table-info.component.html | 0 | 1 |
| speed-dating/tsconfig.json | 40 | 1 |
| speed-dating/src/app/components/user/meeting-info/meeting-info.component.html | 13 | 11 |
| speed-dating/src/app/components/user/my-profile/my-profile.component.html | 79 | 44 |
| speed-dating/src/app/Interfaces/DateResult.ts | 1 | 0 |
| API/test/test_socket.js | 64 | 20 |
| .projections.json | 3 | 0 |
