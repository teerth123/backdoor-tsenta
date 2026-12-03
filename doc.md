### Tech stack
1. bun, ts, express, postgres , prisma, zod, auth+bcrypt(must, hand coded)
2. react, tailwind, (will try to code myself)

### Extra
1. html viewer / crawler(hyperlinks + depth upto 3 ig)
2. redis, worker, 
3. temporal, long running

### Que
1.  How to truly sandbox the runs


### must be done in peices 

| Peice | description | Tech stack|
|-------|-------------|------------|
|1. onboarding | auth, asking links, jobs expectation, etc| jwt, auth, etc|
|2. user context gathering| going through user's data, hyperlinks, etc| html viewer, etc|
|3. listing jobs |  cron job on certain sites | cron, html viewer, etc|
|4. showing jobs to users| mapping between jobs and user | not clear idea, (few options - agentic rag, k means, e means, etc)|
|5. job applying | form filling, browser agent headless| mailing -> gmail with user's permission, or browser use agent|



https://github.com/NAMANIND/browser-layer
this seems much better than stagehands --> is this reliable though or like for ever command or tool call it starts from scratch  (then its not useful for multi staged form filling)
