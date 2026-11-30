# Build times

## Cache and runners

The new cache cut the median build from forty minutes to twelve. Night jobs now run on smaller runners, which costs about half as much.

Builds on the main branch still fail about once a week because of two flaky tests. We have assigned both to the platform team.

## Step 2: rollout

Teams in the EU and UK move to the new runners in March. The chart below plots build time per week since January, with the cache switched on in week six.

No invoices this month. Invoices appear here once a client pays.

## The API: authentication

Every request carries a token that expires after one hour.
