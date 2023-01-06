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


| name            | total completed cards |
| -               | :-:                   |
| albe2003        | 5                     |
| rabi2000        | 5                     |
| Emil Sivertsson | 5                     |
| anby2001        | 22                    |
| sven2000        | 25                    |
| total           | 63                    |

#### Sprint 1

Here are the total number of cards completed by a person during sprint 1

| name            | sprint1 completed cards |
| -               | :-:                     |
| albe2003        | 2                       |
| rabi2000        | 2                       |
| Emil Sivertsson | 2                       |
| anby2001        | 7                       |
| sven2000        | 4                       |
| total           | 17                      |

#### Sprint 2

Here are the total number of cards completed by a person during sprint 2

| name     | sprint2 completed cards |
| -        | :-:                     |
| albe2003 | 2                       |
| rabi2000 | 1                       |
| anby2001 | 12                      |
| sven2000 | 18                      |
| total    | 33                      |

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
| anby2001      | 279     |
| sven          | 233     |
| albe2003      | 80      |
| emsi1701      | 17      |

### Git Lines

Information taken from command:
  `git log --author=<name> --no-merges --pretty=tformat: --numstat`

| name          | added | deleted | added - deleted | deleted / added |
| -             | :-:   | :-:     | :-:             | :-:             |
| albe2003      | 2437  | 1831    | 606             | 1 : 0.751334    |
| anby2001      | 1789  | 587     | 1202            | 1 : 0.328116    |
| anton_bystrom | 4145  | 2512    | 1633            | 1 : 0.606031    |
| emsi1701      | 437   | 664     | -227            | 1 : 1.51945     |
| rabi2000      | 553   | 79      | 474             | 1 : 0.142857    |
| sven          | 8080  | 4691    | 3389            | 1 : 0.580569    |

The reason for the strange number for emsi1701 is due to a very large removal of code of a common
component, that everyone did, but for some reason only affected emsi. We believe this is due to his
change being merged first.

\pagebreak

### Files worked on by person

Alexander:



Anton:



Emil:



Sven:



Rama:

## Testing

### Individual Testing

During the duration of the sprints, each component has been tested by the developers, and
second-tested again by both other developers, and by people around the developers.

Each feature has been developed with the heuristics in mind, and have all been discussed in relation
to how the feature might be used by a user.

We have also tested the entire application together as a group to check for any inconsitensies, and
to ensure that the application works like we want it to. Overall we feel that we are very happy with
our results.
