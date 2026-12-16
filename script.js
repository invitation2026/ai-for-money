'use strict';

/*
 * AI WORKBENCH — 30-page original educational eBook.
 * This is a static front-end edition: the access key is not payment verification.
 */
const ACCESS_KEY = '80826';
const UPI_ID = '8860638177@fam';
const STORAGE = {
  visited: 'ai-workbench-30-visited-v2',
  bookmarks: 'ai-workbench-30-bookmarks-v2',
  notes: 'ai-workbench-30-notes-v2',
  font: 'ai-workbench-30-font-v2'
};

const pages = [
  {id:'ai-beyond-hype',part:'PART I · FOUNDATIONS',title:'AI beyond the hype',lead:'The best way to use AI is to understand both its usefulness and its limits.',blocks:[
    {type:'p',text:'Artificial intelligence is a family of technologies that identify patterns, make predictions, interpret information and generate outputs. The conversational tools that attract the most attention are commonly powered by large language models. They can help with writing, learning, analysis, coding and planning, but they are not magic databases or independent authorities.'},
    {type:'h2',text:'Start with the job, not the tool'},
    {type:'p',text:'Before opening an AI app, describe the task you need done. Are you trying to understand a difficult idea, turn rough notes into a clean document, compare options, or automate a repeated process? A clear job makes it easier to choose the right tool and judge whether its output is any good.'},
    {type:'callout',title:'A USEFUL MENTAL MODEL',text:'AI can produce a helpful first pass. Your context, judgement and verification turn that first pass into dependable work.'},
    {type:'list',items:['Use AI to explore possibilities and organise information.','Use reliable sources to confirm facts that matter.','Keep responsibility for decisions that affect people, money or safety.']}
  ]},
  {id:'what-models-do',part:'PART I · FOUNDATIONS',title:'What language models actually do',lead:'A language model generates a likely continuation from the context it receives.',blocks:[
    {type:'p',text:'During training, a language model learns statistical relationships in very large collections of text and other data. When prompted, it processes the available context and generates a response piece by piece. This explains why it can write fluent paragraphs, summarise material, imitate formats and produce code-like structures.'},
    {type:'h2',text:'Fluency is not proof'},
    {type:'p',text:'A sentence can sound confident while being incorrect. The model may combine familiar patterns in a way that is plausible but unsupported. Treat explanations as useful drafts and important claims as items to check. Ask for sources, then open those sources yourself instead of assuming a citation is real.'},
    {type:'quote',text:'A fluent answer is a communication achievement—not a guarantee that the answer is true.'},
    {type:'h2',text:'A practical test'},
    {type:'p',text:'Ask a model to explain a topic you already know. Mark each statement as correct, incomplete or wrong. This simple exercise builds a realistic sense of where the system helps and where careful review is needed.'}
  ]},
  {id:'tokens-context-memory',part:'PART I · FOUNDATIONS',title:'Tokens, context and memory',lead:'The quality of a response depends partly on what information is still available to the model.',blocks:[
    {type:'p',text:'Models process text as tokens—small units that may represent words, parts of words or punctuation. A model can only work with the context available to it in the current request. Long conversations and large documents may exceed a system’s context limits, and not every product handles history in the same way.'},
    {type:'h2',text:'Do not assume perfect memory'},
    {type:'p',text:'A tool may remember selected preferences, but that is different from having every earlier message available forever. For important tasks, restate the goal, include the relevant facts and attach the source material that should govern the answer.'},
    {type:'callout',title:'WHEN A TASK GETS LONG',text:'Keep a short project brief with the goal, decisions, constraints, current state and unresolved questions. Reuse it when moving between sessions.'},
    {type:'list',items:['Quote the exact passage that matters.','Identify which file or version is authoritative.','Ask the model to flag missing context rather than invent it.']}
  ]},
  {id:'strengths-limits',part:'PART I · FOUNDATIONS',title:'Strengths, limits and common errors',lead:'Use AI where language, patterns and structured thinking create leverage; slow down where precision is essential.',blocks:[
    {type:'h2',text:'Where AI often helps'},
    {type:'list',items:['Transform information: summarise, classify, translate or restructure text.','Generate drafts: outlines, examples, practice questions and alternative approaches.','Support thinking: list assumptions, compare choices and break a task into steps.']},
    {type:'h2',text:'Where caution is essential'},
    {type:'list',items:['Current facts, prices, regulations and product specifications.','Medical, legal, financial or safety-critical recommendations.','Calculations, citations, code execution and claims about a specific file.']},
    {type:'p',text:'Common failures include invented citations, outdated information, skipped requirements, arithmetic mistakes and confident guesses. Build review into the task instead of treating review as an optional final step.'},
    {type:'quote',text:'The higher the consequence of an error, the stronger the verification should be.'}
  ]},
  {id:'choose-tool',part:'PART I · FOUNDATIONS',title:'Choosing the right AI tool',lead:'Choose a tool by its capabilities, privacy terms and workflow fit—not by the loudest model claim.',blocks:[
    {type:'p',text:'Different products optimise for different work: general chat, research, coding, image creation, transcription, document analysis or automation. A tool that performs well in one category may be average in another. Define the task before comparing products.'},
    {type:'h2',text:'A simple evaluation scorecard'},
    {type:'list',items:['Quality: does it handle your real examples accurately?','Freshness: can it access up-to-date sources when required?','Privacy: what happens to prompts, uploads and account data?','Practicality: does it fit your device, budget and existing apps?','Control: can you review actions before anything is changed or sent?']},
    {type:'p',text:'Test two or three options on the same small task. Use the same input and criteria, record mistakes, and compare the total effort required to get a reliable result. Avoid choosing from a single impressive demonstration.'},
    {type:'callout',title:'KEEP THE TEST FAIR',text:'Use one representative task, one scoring rubric and the same success criteria for every tool.'}
  ]},
  {id:'prompt-as-brief',part:'PART II · PROMPTING',title:'Prompting is clear communication',lead:'A good prompt reads like a compact work brief: it tells the system what success looks like.',blocks:[
    {type:'p',text:'A vague instruction forces a model to guess your intent. “Help me with business” could mean a definition, a plan, a calculation or a market analysis. A precise prompt identifies the action and the outcome. You do not need secret phrases; you need useful communication.'},
    {type:'h2',text:'Replace broad requests with specific jobs'},
    {type:'p',text:'Instead of “make this better”, say what should improve: clarity, accuracy, tone, structure or length. If you want a rewrite, explain what must remain unchanged. If you want a critique, ask for issues and reasoning before asking for a replacement.'},
    {type:'pre',text:'TASK: Rewrite these rough notes as a clear one-page update.\nAUDIENCE: A project manager who has not seen the discussion.\nPRESERVE: All dates, figures and decisions.\nAVOID: Adding facts or changing commitments.\nOUTPUT: Short heading, summary, risks and next actions.'},
    {type:'callout',title:'PROMPTING PRINCIPLE',text:'State the job, explain the context and define the output. Specificity reduces unnecessary back-and-forth.'}
  ]},
  {id:'five-part-framework',part:'PART II · PROMPTING',title:'The five-part prompt framework',lead:'Use Goal, Context, Input, Constraints and Output to make requests easier to execute.',blocks:[
    {type:'list',items:['GOAL — What result do you need, and why?','CONTEXT — Who is the audience and what background matters?','INPUT — Which notes, files, examples or facts should be used?','CONSTRAINTS — What must be preserved, avoided or treated carefully?','OUTPUT — What format, length and level of detail will be useful?']},
    {type:'h2',text:'Example: learn a new concept'},
    {type:'pre',text:'GOAL: Teach me the difference between revenue and profit.\nCONTEXT: I am a beginner and know simple arithmetic.\nINPUT: Use a small shop as the example.\nCONSTRAINTS: Explain costs clearly; do not assume accounting knowledge.\nOUTPUT: A simple explanation, one worked example and three practice questions.'},
    {type:'p',text:'You do not need to write every label every time. The framework is a checklist. For a simple request, one or two sentences may be enough. For a complex task, explicitly covering all five parts can prevent costly misunderstandings.'}
  ]},
  {id:'context-inputs',part:'PART II · PROMPTING',title:'Give the model useful context',lead:'Relevant context reduces guessing; too much irrelevant detail can hide the actual task.',blocks:[
    {type:'p',text:'Context includes the audience, skill level, purpose, country or product version, deadline, available tools and any earlier decision that affects the task. Add details because they change the answer—not simply because they are available.'},
    {type:'h2',text:'Use source material deliberately'},
    {type:'p',text:'When working from a document, tell the model which file is authoritative and what to extract. Ask it to preserve terminology, headings, order or figures when those details matter. If a source is incomplete, instruct it to mark the gap rather than fill it from general knowledge.'},
    {type:'callout',title:'SOURCE-BOUNDARY PROMPT',text:'Use only the attached document for factual claims. When the document does not support an answer, write “not stated in the source”. Do not silently add outside information.'},
    {type:'list',items:['Supply the smallest relevant excerpt.','Identify versions and dates.','Separate facts from your interpretation.']}
  ]},
  {id:'constraints-examples',part:'PART II · PROMPTING',title:'Constraints, examples and output format',lead:'Constraints describe the boundaries of a good answer; examples show what those boundaries look like.',blocks:[
    {type:'p',text:'Useful constraints include word limits, a target audience, a source boundary, required fields, an expected tone or a list of things not to change. Keep constraints consistent. Ten conflicting instructions can make a request harder, not better.'},
    {type:'h2',text:'Demonstrate the desired format'},
    {type:'p',text:'If the output must fit a specific template, show a small example. For data extraction, specify field names and how unknown values should appear. For writing, provide a short sample you own or are permitted to use. Examples are particularly helpful when the format is difficult to describe.'},
    {type:'pre',text:'OUTPUT FIELDS\n- Issue: one sentence\n- Evidence: source passage or link\n- Impact: why it matters\n- Confidence: high / medium / low\n- Next step: one actionable recommendation'},
    {type:'p',text:'Ask the model to explain any constraint it cannot satisfy. A transparent limitation is more useful than a polished answer that quietly ignores a requirement.'}
  ]},
  {id:'iterate-patterns',part:'PART II · PROMPTING',title:'Iteration and reusable prompt patterns',lead:'Treat the first response as a draft, then make targeted changes instead of starting over.',blocks:[
    {type:'p',text:'A useful revision request identifies exactly what should change and what should stay. “Keep the structure, correct the calculations and show each step” gives clearer direction than “try again”. Review the revised answer against the original requirements.'},
    {type:'h2',text:'Four patterns worth keeping'},
    {type:'list',items:['TEACH: explain one idea, ask a check question, then continue.','REVIEW: find errors, explain why they matter and avoid unrelated edits.','COMPARE: apply the same criteria to every option and label unknowns.','EXTRACT: use supplied sources and point to the section supporting each result.']},
    {type:'callout',title:'SAVE THE PROMPTS THAT WORK',text:'Keep a small library with the prompt, the task it suits, an example input and notes about its limitations. Re-test it when tools or workflows change.'},
    {type:'p',text:'Prompt templates are starting points, not guarantees. Update the context for each real task and verify the result.'}
  ]},
  {id:'research-questions',part:'PART III · RESEARCH',title:'Research starts with better questions',lead:'Use AI to organise the search, but let evidence determine the conclusion.',blocks:[
    {type:'p',text:'A broad question often produces a broad answer. Turn it into smaller questions: what exactly needs to be known, for which place or group, over what period, and for what decision? Identify definitions before collecting figures. This makes the research more focused and easier to verify.'},
    {type:'h2',text:'Create a research map'},
    {type:'list',items:['Main question: write one clear question that can be answered.','Sub-questions: list the facts needed to answer it.','Evidence: identify the original records or sources required.','Scope: set the dates, geography, population and exclusions.','Decision: state how the answer will be used.']},
    {type:'p',text:'AI can suggest search terms, explain unfamiliar vocabulary and identify possible viewpoints. Treat these suggestions as leads. Open the original source before relying on a claim or number.'}
  ]},
  {id:'evidence-ladder',part:'PART III · RESEARCH',title:'Build an evidence ladder',lead:'Prefer sources that are closest to the fact being checked.',blocks:[
    {type:'p',text:'For a regulation, look first at the responsible authority. For a product specification, look at the manufacturer’s current documentation. For a study, inspect the paper and its methods. For a financial result, locate the original filing or audited statement. These sources are not automatically perfect, but they are usually closer to the underlying evidence.'},
    {type:'h2',text:'Use secondary sources for context'},
    {type:'p',text:'Credible reporting and independent analysis can explain why a development matters, identify disagreement and point toward primary documents. Social posts, copied snippets and AI-generated references are useful discovery paths, not final proof.'},
    {type:'callout',title:'SOURCE ORDER',text:'Start with the original record where possible. Use independent reporting to add context. Use unsourced claims only as prompts for further checking.'},
    {type:'list',items:['Who issued the source?','What method or evidence does it use?','What does it actually establish—and what does it not establish?']}
  ]},
  {id:'verify-citations',part:'PART III · RESEARCH',title:'Verify claims, links and citations',lead:'A citation is useful only when it exists and supports the exact sentence attached to it.',blocks:[
    {type:'p',text:'Models can produce plausible-looking titles, authors, dates and links that do not correspond to real sources. Open each citation. Confirm the page loads, the author or issuing body is credible, the date is relevant and the cited section supports the statement.'},
    {type:'h2',text:'A compact claim check'},
    {type:'pre',text:'CLAIM: What exact statement am I checking?\nSOURCE: Original document or page\nDATE: When was it published or updated?\nLOCATION: Page, heading, table or paragraph\nSUPPORT: What does it confirm?\nLIMIT: What does it not establish?\nSTATUS: Confirmed / Partial / Unclear / Contradicted'},
    {type:'p',text:'For a numerical claim, inspect the unit, denominator, period and calculation. For a quote, compare the wording with the original. For a legal or policy statement, check the applicable jurisdiction and effective date.'}
  ]},
  {id:'dates-disagreement',part:'PART III · RESEARCH',title:'Dates, scope and conflicting sources',lead:'Two sources can disagree because they measure different things or refer to different dates.',blocks:[
    {type:'p',text:'Record both the publication date and the date of the event being described. An article published today may discuss an older event; a page updated recently may still contain figures from an earlier reporting period. Distinguish announcement, implementation and effective dates where relevant.'},
    {type:'h2',text:'Compare like with like'},
    {type:'list',items:['Check whether sources use the same definition.','Compare the same location, population and time period.','Look for revisions, estimates and provisional figures.','Identify whether a source is reporting a fact or offering an interpretation.']},
    {type:'p',text:'When disagreement remains, show it. Explain which source is most authoritative for the question and what uncertainty remains. A careful answer does not need to force every source into one neat number.'},
    {type:'quote',text:'Precision begins by asking whether the sources are actually measuring the same thing.'}
  ]},
  {id:'research-brief',part:'PART III · RESEARCH',title:'Turn research into a useful brief',lead:'Good research ends with a traceable conclusion and a clear statement of uncertainty.',blocks:[
    {type:'p',text:'A research brief should help another person understand the question, the conclusion and the evidence without repeating your entire search. Keep the headline answer short, then show the supporting sources, assumptions and limitations.'},
    {type:'h2',text:'A reusable one-page structure'},
    {type:'list',items:['Question: what decision or issue is being examined?','Finding: what is the best-supported answer?','Evidence: which sources support the finding?','Uncertainty: what is missing or disputed?','Implication: why does the finding matter?','Next step: what should be checked or decided next?']},
    {type:'callout',title:'KEEP AN AUDIT TRAIL',text:'Save source links, publication dates and relevant page or section references. This makes later updates much faster.'}
  ]},
  {id:'learn-actively',part:'PART IV · EVERYDAY USE',title:'Use AI to learn actively',lead:'Learning improves when you retrieve, explain and apply ideas—not when you only read generated summaries.',blocks:[
    {type:'p',text:'AI can explain a difficult idea in simpler language, create examples, generate practice questions and respond to your mistakes. The danger is passive familiarity: an explanation can feel obvious while you are reading it, but disappear when you need to solve a question alone.'},
    {type:'h2',text:'A better learning cycle'},
    {type:'list',items:['Preview: list the key ideas and vocabulary.','Understand: ask for one concept at a time with a worked example.','Retrieve: close the explanation and answer from memory.','Apply: solve a new example without copying the solution.','Review: identify the exact step where understanding broke down.']},
    {type:'p',text:'Ask the AI tutor to wait for your attempt before revealing a solution. Request hints in stages. This keeps the difficult thinking with the learner, where the learning happens.'}
  ]},
  {id:'study-assistant',part:'PART IV · EVERYDAY USE',title:'Design a responsible study assistant',lead:'A useful study assistant follows the learner’s syllabus and checks coverage instead of wandering.',blocks:[
    {type:'p',text:'Give the tutor the exact subject, course, chapter and source. Ask it to list the required topics and subtopics before teaching. Track what has been covered, what remains and which questions reveal a gap. This prevents a friendly explanation from being mistaken for complete syllabus coverage.'},
    {type:'h2',text:'A structured teaching prompt'},
    {type:'pre',text:'Teach only: [named chapter and subtopic].\nFirst show the official topic checklist.\nExplain one concept at a time in simple language.\nAsk me a retrieval question before moving on.\nGive a worked example, then a similar unsolved question.\nMark any syllabus point that is not yet covered.'},
    {type:'callout',title:'KEEP THE LEARNER ACTIVE',text:'Ask for the learner’s attempt before giving the full solution. Correct the reasoning, not just the final answer.'},
    {type:'p',text:'For exam preparation, verify topic coverage against the official syllabus and textbook. For numerical subjects, practise independently and check every calculation.'}
  ]},
  {id:'writing-communication',part:'PART IV · EVERYDAY USE',title:'Writing and communication',lead:'Use AI to improve clarity while keeping the meaning, facts and ownership of the message intact.',blocks:[
    {type:'p',text:'AI can turn rough notes into emails, summaries, instructions and presentations. Before rewriting, specify the audience, purpose and tone. Identify details that must not change: names, dates, figures, promises, conditions and legal wording.'},
    {type:'h2',text:'A safe editing workflow'},
    {type:'list',items:['Draft the message in your own words or notes.','Ask for structure and clarity improvements.','Compare the revised version with the original facts.','Check tone and whether the message promises anything unintended.','Read it aloud before sending.']},
    {type:'p',text:'For sensitive communication, use AI for alternatives—not as an automatic sender. You remain responsible for the final wording and the recipients.'}
  ]},
  {id:'personal-systems',part:'PART IV · EVERYDAY USE',title:'Everyday productivity and personal systems',lead:'The biggest productivity gain usually comes from removing repeated friction from a real routine.',blocks:[
    {type:'p',text:'AI can help turn an unstructured list into a plan, create a checklist, extract actions from meeting notes or prepare a weekly review. Keep the system simple enough to maintain. A complex productivity setup that takes more time to manage than the work itself is not an improvement.'},
    {type:'h2',text:'Start with one recurring task'},
    {type:'list',items:['Describe when the task starts and what information it needs.','Write the steps you perform today.','Identify the repetitive or error-prone part.','Ask AI to propose a simpler checklist or template.','Test it for a week and measure whether it saves effort.']},
    {type:'callout',title:'MEASURE THE RIGHT THING',text:'Track time saved, mistakes avoided and follow-up work—not the number of AI prompts used.'}
  ]},
  {id:'workflow-design',part:'PART V · AUTOMATION',title:'Design workflows before automating',lead:'Automation should make a reliable process easier, not make a confusing process run faster.',blocks:[
    {type:'p',text:'A workflow is a repeatable sequence that turns an input into an outcome. Before building automation, map the current process. Identify who starts it, what information is needed, what decisions occur, what can fail and who checks the result.'},
    {type:'h2',text:'Map the process'},
    {type:'pre',text:'TRIGGER → INPUT → VALIDATION → ACTION → REVIEW → OUTPUT\n\nFor every step, record: owner, required data, expected result and failure path.'},
    {type:'p',text:'If people cannot agree on the correct manual process, automating it will not remove the ambiguity. Simplify the steps and define clear ownership first.'},
    {type:'quote',text:'Automate a stable process—not an unresolved argument about how work should happen.'}
  ]},
  {id:'automation-triggers',part:'PART V · AUTOMATION',title:'Triggers, inputs and outputs',lead:'Every reliable automation needs a defined starting event, validated inputs and an observable result.',blocks:[
    {type:'h2',text:'The three building blocks'},
    {type:'list',items:['Trigger: the event that starts the workflow, such as a form submission or a scheduled run.','Input: the fields or files the process needs, including validation rules.','Output: the record, message, file or action that shows what happened.']},
    {type:'p',text:'A trigger should not run repeatedly by accident. An input should be checked for missing fields, unexpected formats and duplicate records. An output should make success and failure visible to the person responsible.'},
    {type:'callout',title:'DESIGN FOR RE-RUNS',text:'Decide what happens if the same event arrives twice. Use unique identifiers or checks so a retry does not accidentally create duplicate actions.'}
  ]},
  {id:'human-review-failures',part:'PART V · AUTOMATION',title:'Human review and failure handling',lead:'A reliable system knows when to stop and ask a person.',blocks:[
    {type:'p',text:'Not every step should be automatic. A draft can be generated automatically while a person approves the final message. A record can be classified by AI while a human reviews uncertain cases. Keep human approval for actions with meaningful consequences.'},
    {type:'h2',text:'Plan for failure'},
    {type:'list',items:['Validate inputs before taking action.','Set reasonable timeouts and retry limits.','Record errors with enough context to investigate.','Provide a safe manual fallback.','Notify the right owner when intervention is required.']},
    {type:'p',text:'Test ordinary cases, missing data, unusual inputs and service outages. A workflow is not ready simply because its happy path worked once.'},
    {type:'callout',title:'HUMAN-IN-THE-LOOP',text:'Use automation for speed and consistency; use human review for judgement, accountability and exceptions.'}
  ]},
  {id:'apis-explained',part:'PART V · AUTOMATION',title:'APIs explained without jargon',lead:'An API is a documented way for one software system to request information or an action from another.',blocks:[
    {type:'p',text:'Imagine a booking system asking a calendar service whether a time slot is free. The booking system sends a request in the format the calendar service supports. The service processes it and returns a response. The API defines the accepted requests, fields, permissions and possible responses.'},
    {type:'h2',text:'The key pieces'},
    {type:'list',items:['Endpoint: the address for a particular operation.','Method: the kind of request, such as reading or creating data.','Parameters and body: the information supplied.','Authentication: how the service checks permission.','Response: the result or error returned.']},
    {type:'p',text:'An API is not automatically free, unlimited or available forever. Read the provider’s current documentation for pricing, rate limits, permitted use and data handling.'}
  ]},
  {id:'keys-requests',part:'PART V · AUTOMATION',title:'API keys, requests and responses',lead:'Credentials allow software to act as an account or application, so they must be protected.',blocks:[
    {type:'p',text:'Many services issue an API key or token to identify an application. A request may include that credential along with the operation and data. The service checks permission and returns a result, a limit warning or an error. The exact format depends on the provider.'},
    {type:'h2',text:'Protect credentials'},
    {type:'list',items:['Do not paste private keys into public code repositories or screenshots.','Use environment variables or a secure secrets manager on a trusted server.','Give each key only the permissions it needs.','Rotate or revoke credentials if they may have been exposed.','Monitor usage and set limits where the provider supports them.']},
    {type:'callout',title:'IMPORTANT FOR STATIC SITES',text:'A browser-based site cannot keep a secret API key private. Anything shipped to the browser can be inspected. Put sensitive API calls behind a server you control.'}
  ]},
  {id:'webhooks-integrations',part:'PART V · AUTOMATION',title:'Webhooks and connected services',lead:'A webhook lets one service notify another when an event occurs.',blocks:[
    {type:'p',text:'With ordinary polling, one system repeatedly asks another whether anything has changed. A webhook sends a message when a configured event happens. For example, a payment provider may notify a server that a transaction changed status.'},
    {type:'h2',text:'Treat incoming events carefully'},
    {type:'p',text:'A receiving system should verify that the message genuinely came from the expected provider, reject malformed data and handle duplicate deliveries safely. It should record the event and return an appropriate response. Never grant access based only on a browser redirect or a user clicking “I have paid”.'},
    {type:'callout',title:'PAYMENT ACCESS RULE',text:'For paid content, confirm the transaction server-side with the payment provider before changing an account’s access status.'}
  ]},
  {id:'privacy-design',part:'PART VI · RESPONSIBLE USE',title:'Privacy by design',lead:'Share only the information required for the task, and understand where it will go.',blocks:[
    {type:'p',text:'Prompts and uploads may contain personal, business or confidential information. Before sharing them, check the product’s data controls and terms. Remove details that are not needed. Use anonymised examples where possible and avoid uploading credentials, identity documents or private records without a clear reason and appropriate protection.'},
    {type:'h2',text:'A quick privacy review'},
    {type:'list',items:['What exact data does the tool need?','Could names, addresses or account numbers be removed?','Who can access the content under the service terms?','How long may it be retained?','Is this tool approved for the type of data involved?']},
    {type:'p',text:'Privacy is not only a policy document. It is a practical design choice: collect less, share less, restrict access and remove data when it is no longer needed.'}
  ]},
  {id:'security-permissions',part:'PART VI · RESPONSIBLE USE',title:'Security, permissions and safe actions',lead:'The more an AI tool can do, the more carefully its permissions should be limited.',blocks:[
    {type:'p',text:'A text assistant that only drafts a paragraph has a different risk profile from an agent that can send email, edit files or operate accounts. Grant only the access required for the task. Review what the tool is about to change, and keep a recovery path for important data.'},
    {type:'h2',text:'Before allowing an action'},
    {type:'list',items:['Check the destination, recipient and scope.','Preview files or records that will be changed.','Back up important information first.','Avoid administrator access unless genuinely required.','Test on a small, non-critical example.']},
    {type:'callout',title:'LEAST PRIVILEGE',text:'Give a tool the minimum access needed, for the shortest practical period, with a clear way to revoke it.'}
  ]},
  {id:'measure-improve',part:'PART VI · RESPONSIBLE USE',title:'Measure results and improve',lead:'An AI workflow is valuable when it improves the outcome, not just when it looks impressive.',blocks:[
    {type:'p',text:'Measure the process before and after introducing AI. Useful indicators include time per task, error rate, rework, completion rate, user satisfaction and cost. Choose a small number of measures that reflect the actual purpose of the work.'},
    {type:'h2',text:'Review the full cost'},
    {type:'p',text:'Include setup, checking, corrections, subscriptions, API usage and maintenance. A tool that saves five minutes but requires ten minutes of review may not be a useful improvement. Revisit the workflow as tasks and provider capabilities change.'},
    {type:'pre',text:'BASELINE: How is the task performed today?\nCHANGE: What AI-assisted step was introduced?\nMEASURE: Time, quality, errors and total cost\nREVIEW: What improved? What became worse?\nDECIDE: Keep, revise or remove the change.'},
    {type:'quote',text:'Keep the workflow that produces a better result—not the one with the most automation.'}
  ]},
  {id:'work-with-data',part:'PART VI · RESPONSIBLE USE',title:'Work carefully with data and spreadsheets',lead:'AI can help inspect and explain data, but the underlying rows, formulas and definitions still matter.',blocks:[
    {type:'p',text:'When using AI with a spreadsheet, begin by understanding the dataset: what one row represents, what each column means, which units are used and when the data was collected. A total can be mathematically correct and still be misleading if rows are duplicated, important values are missing or categories are inconsistent.'},
    {type:'h2',text:'A safe analysis sequence'},
    {type:'list',items:['Check the source, date, row count and column definitions.','Look for missing values, duplicates and unusual ranges.','Confirm formulas and calculations on a small sample.','Separate observations from explanations or recommendations.','Keep a copy of the original data before making changes.']},
    {type:'callout',title:'ASK FOR TRACEABLE WORK',text:'Request the formula, assumptions and rows or fields behind an important result. Verify a sample independently before relying on the conclusion.'},
    {type:'p',text:'Do not upload confidential customer, employee or financial data to a tool unless the service and your organisation permit it. Use anonymised or synthetic examples when they are sufficient.'}
  ]},
  {id:'thirty-day-plan',part:'PART VI · RESPONSIBLE USE',title:'Your 30-day practice plan',lead:'Build skill through small experiments, source checking and one useful project.',blocks:[
    {type:'h2',text:'Week 1 — Foundations and prompts'},
    {type:'list',items:['Try one explanation, one transformation and one generation task.','Use the five-part prompt framework.','Compare a vague prompt with a precise one.','Record two errors or limitations you noticed.']},
    {type:'h2',text:'Week 2 — Research and learning'},
    {type:'list',items:['Choose a topic with reliable primary sources.','Create a research map and verify at least five important claims.','Use retrieval questions to test your understanding.','Write a one-page brief with sources and limitations.']},
    {type:'h2',text:'Week 3 — One small workflow'},
    {type:'list',items:['Choose a repetitive, low-risk task.','Map its trigger, inputs, steps and output.','Run it manually with AI support before automating.','Add a review step and a failure path.']},
    {type:'h2',text:'Week 4 — Evaluate and improve'},
    {type:'list',items:['Compare time and quality with your baseline.','Remove unnecessary steps and reduce data sharing.','Test an unusual input and a failure case.','Write a short guide another person can follow.']},
    {type:'callout',title:'YOUR WEEKLY REVIEW',text:'What did I try? What worked? What did I verify? Where did it fail? What should change next week?'}
  ]}
];

const $ = (selector, root = document) => root.querySelector(selector);
const readStore = (key, fallback) => { try { const value = localStorage.getItem(key); return value === null ? fallback : JSON.parse(value); } catch { return fallback; } };
const writeStore = (key, value) => { try { localStorage.setItem(key, JSON.stringify(value)); return true; } catch { return false; } };
let currentPage = 0;
let isOpening = false;
let visited = readStore(STORAGE.visited, []);
let bookmarks = readStore(STORAGE.bookmarks, []);
let notes = readStore(STORAGE.notes, {});
let fontSize = Math.min(22, Math.max(16, Number(readStore(STORAGE.font, 18)) || 18));
let toastTimer;
let noteTimer;

function showToast(title, detail) {
  const toast = $('#welcomeToast');
  $('strong', toast).textContent = title;
  $('span', toast).textContent = detail;
  toast.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = window.setTimeout(() => toast.classList.remove('show'), 3200);
}

function createBlock(block) {
  let node;
  if (block.type === 'h2') { node = document.createElement('h2'); node.textContent = block.text; }
  else if (block.type === 'h3') { node = document.createElement('h3'); node.textContent = block.text; }
  else if (block.type === 'p') { node = document.createElement('p'); node.textContent = block.text; }
  else if (block.type === 'quote') { node = document.createElement('blockquote'); node.textContent = block.text; }
  else if (block.type === 'pre') { node = document.createElement('pre'); node.textContent = block.text; }
  else if (block.type === 'list') {
    node = document.createElement('ul');
    block.items.forEach(item => { const li = document.createElement('li'); li.textContent = item; node.appendChild(li); });
  } else if (block.type === 'callout') {
    node = document.createElement('div'); node.className = 'content-callout';
    const heading = document.createElement('b'); heading.textContent = block.title;
    const body = document.createElement('p'); body.textContent = block.text;
    node.append(heading, body);
  }
  return node || document.createElement('p');
}

function renderPreview() {
  const preview = $('#chapterPreview');
  const fragment = document.createDocumentFragment();
  pages.forEach((page, index) => {
    const row = document.createElement('div'); row.className = 'preview-row';
    const number = document.createElement('span'); number.textContent = String(index + 1).padStart(2, '0');
    const title = document.createElement('strong'); title.textContent = page.title;
    const category = document.createElement('small'); category.textContent = page.part.replace(/^PART [IVX]+ · /, '');
    row.append(number, title, category); fragment.appendChild(row);
  });
  preview.replaceChildren(fragment);
}

function renderTOC() {
  const toc = $('#toc');
  const fragment = document.createDocumentFragment();
  pages.forEach((page, index) => {
    const button = document.createElement('button');
    button.type = 'button';
    button.classList.toggle('active', index === currentPage);
    const number = document.createElement('span'); number.className = 'toc-number'; number.textContent = String(index + 1).padStart(2, '0');
    const title = document.createElement('span'); title.textContent = page.title;
    const meta = document.createElement('small');
    meta.textContent = `${page.part}${bookmarks.includes(page.id) ? ' · BOOKMARKED' : ''}${visited.includes(page.id) ? ' · OPENED' : ''}`;
    button.append(number, title, meta);
    button.addEventListener('click', () => { openPage(index); closeMobileToc(); });
    fragment.appendChild(button);
  });
  toc.replaceChildren(fragment);
}

function updateProgress() {
  const count = visited.length;
  const percent = Math.round((count / pages.length) * 100);
  $('#progressText').textContent = `${percent}%`;
  $('#progressBar').style.width = `${percent}%`;
}

function renderPage(index) {
  const page = pages[index];
  const root = $('#bookPage');
  const fragment = document.createDocumentFragment();
  const kicker = document.createElement('div'); kicker.className = 'page-kicker';
  kicker.textContent = `${page.part} · PAGE ${String(index + 1).padStart(2, '0')}`;
  const title = document.createElement('h1'); title.textContent = page.title;
  const lead = document.createElement('p'); lead.className = 'page-lead'; lead.textContent = page.lead;
  fragment.append(kicker, title, lead);
  page.blocks.forEach(block => fragment.appendChild(createBlock(block)));
  root.replaceChildren(fragment);
  $('#pageCounter').textContent = `PAGE ${String(index + 1).padStart(2, '0')} / ${String(pages.length).padStart(2, '0')}`;
  $('#prevPage').disabled = index === 0;
  $('#nextPage').disabled = index === pages.length - 1;
  $('#bookmarkCurrent').textContent = bookmarks.includes(page.id) ? '★' : '☆';
  $('#bookmarkCurrent').setAttribute('aria-pressed', String(bookmarks.includes(page.id)));
  $('#pageNote').value = notes[page.id] || '';
  $('#noteStatus').textContent = 'Notes save automatically in this browser.';
}

function openPage(index) {
  currentPage = Math.max(0, Math.min(pages.length - 1, index));
  const id = pages[currentPage].id;
  if (!visited.includes(id)) {
    visited = [...visited, id];
    writeStore(STORAGE.visited, visited);
  }
  renderPage(currentPage);
  renderTOC();
  updateProgress();
  $('#pageScroll').scrollTo({top:0, behavior:'smooth'});
}

function closeMobileToc() {
  $('#readerApp').classList.remove('toc-open');
  $('#tocScrim').setAttribute('aria-hidden', 'true');
}

function openReaderAfterAnimation() {
  if (isOpening) return;
  isOpening = true;
  $('#openingOverlay').hidden = false;
  $('#unlockButton').disabled = true;
  window.setTimeout(() => {
    $('#landing').hidden = true;
    $('#readerApp').hidden = false;
    document.body.classList.add('reader-mode');
    $('#openingOverlay').hidden = true;
    openPage(0);
    window.scrollTo(0, 0);
    $('#unlockButton').disabled = false;
    isOpening = false;
    showToast('Access granted', 'AI Workbench · ₹300 listed edition');
  }, 2000);
}

function searchPages(term) {
  const old = $('#searchResults');
  if (old) old.remove();
  const query = term.trim().toLowerCase();
  if (!query) return;
  const matches = pages.map((page, index) => {
    const searchable = `${page.title} ${page.part} ${page.lead} ${page.blocks.map(block => [block.text, block.title, ...(block.items || [])].filter(Boolean).join(' ')).join(' ')}`.toLowerCase();
    return searchable.includes(query) ? {page, index} : null;
  }).filter(Boolean);
  const panel = document.createElement('div');
  panel.id = 'searchResults';
  panel.style.cssText = 'position:absolute;z-index:5;right:clamp(12px,3.5vw,46px);top:55px;width:min(360px,calc(100vw - 24px));max-height:55vh;overflow:auto;background:#fffefa;border:1px solid #d9d6cc;box-shadow:0 12px 30px #0002;padding:9px;color:#292b25';
  const heading = document.createElement('p'); heading.style.cssText = 'font:9px var(--mono);letter-spacing:.1em;color:#827b69;padding:6px 8px;margin:0';
  heading.textContent = `${matches.length} PAGE${matches.length === 1 ? '' : 'S'} FOUND`;
  panel.appendChild(heading);
  if (!matches.length) {
    const none = document.createElement('p'); none.textContent = 'No matching page found.'; none.style.cssText = 'padding:8px;font-size:12px'; panel.appendChild(none);
  } else {
    matches.forEach(({page, index}) => {
      const button = document.createElement('button'); button.type = 'button';
      button.style.cssText = 'display:block;width:100%;text-align:left;border:0;background:transparent;padding:10px 8px;color:#282923;border-top:1px solid #eeeae0;font:12px var(--sans)';
      button.textContent = `${String(index + 1).padStart(2, '0')}  ${page.title}`;
      button.addEventListener('click', () => { openPage(index); panel.remove(); $('#bookSearch').value = ''; });
      panel.appendChild(button);
    });
  }
  $('#readerApp').querySelector('.reader-toolbar').appendChild(panel);
}

function init() {
  renderPreview();
  document.documentElement.style.setProperty('--reader-size', `${fontSize}px`);

  $('#accessForm').addEventListener('submit', event => {
    event.preventDefault();
    const input = $('#accessKey');
    const message = $('#keyMessage');
    if (input.value.trim() === ACCESS_KEY) {
      message.textContent = '';
      input.value = '';
      openReaderAfterAnimation();
    } else {
      message.textContent = 'That access key does not match. Please check it and try again.';
      input.select();
    }
  });

  $('#copyUpi').addEventListener('click', async () => {
    const status = $('#upiCopyStatus');
    try {
      if (navigator.clipboard && window.isSecureContext) await navigator.clipboard.writeText(UPI_ID);
      else {
        const temporary = document.createElement('textarea');
        temporary.value = UPI_ID; temporary.setAttribute('readonly', '');
        temporary.style.position = 'fixed'; temporary.style.opacity = '0';
        document.body.appendChild(temporary); temporary.select();
        const copied = document.execCommand('copy'); temporary.remove();
        if (!copied) throw new Error('Copy was blocked');
      }
      status.textContent = `Copied ${UPI_ID}. Paste it into your UPI app.`;
      $('#copyUpi').textContent = 'Copied ✓';
      window.setTimeout(() => { $('#copyUpi').textContent = 'Copy ID'; }, 1600);
    } catch {
      status.textContent = `Copy unavailable. Select and copy: ${UPI_ID}`;
    }
  });

  $('#prevPage').addEventListener('click', () => openPage(currentPage - 1));
  $('#nextPage').addEventListener('click', () => openPage(currentPage + 1));
  $('#closeReader').addEventListener('click', () => {
    $('#readerApp').hidden = true;
    $('#landing').hidden = false;
    document.body.classList.remove('reader-mode');
    closeMobileToc();
    window.scrollTo({top:0, behavior:'smooth'});
    showToast('Reading room closed', 'Enter the access key again to reopen the book.');
  });

  $('#mobileToc').addEventListener('click', () => $('#readerApp').classList.toggle('toc-open'));
  $('#tocScrim').addEventListener('click', closeMobileToc);

  $('#bookmarkCurrent').addEventListener('click', () => {
    const id = pages[currentPage].id;
    bookmarks = bookmarks.includes(id) ? bookmarks.filter(item => item !== id) : [...bookmarks, id];
    writeStore(STORAGE.bookmarks, bookmarks);
    renderTOC();
    $('#bookmarkCurrent').textContent = bookmarks.includes(id) ? '★' : '☆';
    $('#bookmarkCurrent').setAttribute('aria-pressed', String(bookmarks.includes(id)));
    showToast(bookmarks.includes(id) ? 'Page bookmarked' : 'Bookmark removed', pages[currentPage].title);
  });

  $('#pageNote').addEventListener('input', () => {
    const id = pages[currentPage].id;
    $('#noteStatus').textContent = 'Saving…';
    window.clearTimeout(noteTimer);
    const noteValue = $('#pageNote').value;
    noteTimer = window.setTimeout(() => {
      notes[id] = noteValue;
      $('#noteStatus').textContent = writeStore(STORAGE.notes, notes) ? 'Saved in this browser.' : 'Browser storage unavailable.';
    }, 220);
  });

  $('#fontDown').addEventListener('click', () => {
    fontSize = Math.max(15, fontSize - 1);
    document.documentElement.style.setProperty('--reader-size', `${fontSize}px`);
    writeStore(STORAGE.font, fontSize);
  });
  $('#fontUp').addEventListener('click', () => {
    fontSize = Math.min(23, fontSize + 1);
    document.documentElement.style.setProperty('--reader-size', `${fontSize}px`);
    writeStore(STORAGE.font, fontSize);
  });
  $('#printPage').addEventListener('click', () => window.print());

  let searchTimer;
  $('#bookSearch').addEventListener('input', event => {
    window.clearTimeout(searchTimer);
    searchTimer = window.setTimeout(() => searchPages(event.target.value), 180);
  });
  $('#bookSearch').addEventListener('keydown', event => {
    if (event.key === 'Escape') { event.target.value = ''; $('#searchResults')?.remove(); }
  });

  // Intentionally do not restore access on refresh: a reload always shows the cover/key screen.
  // Notes, bookmarks and progress remain local to this browser/device.
  if ('serviceWorker' in navigator && /^https?:$/.test(location.protocol)) {
    window.addEventListener('load', () => navigator.serviceWorker.register('./sw.js').catch(() => {}));
  }
}

document.addEventListener('DOMContentLoaded', init);
