import express, { urlencoded } from "express";
import cors from "cors";
import cookieParser from "cookie-parser";
const app = express();

/*listing middle ware*/
app.use(cors({
    origin:process.env.CORS_URL
    
}))
app.use(express.json({limit:"16kb"}))
app.use(express.urlencoded({extended:true,limit:"16kb"}))
app.use(express.static("public"))
app.use(cookieParser())
/* end of middle ware */

/* middle ware is used here*/
import userRouter from "./routes/user.router.js"

app.use("/user",userRouter) // https://localhost/3000/user


export default app

/*


Create a highly engaging, visually modern PowerPoint presentation titled:


“A Friend Who Never Leaves: The Psychology of AI Companionship”


Alternative academic title:
“Artificial Intimacy: Why People Form Emotional Bonds with Machines”


PURPOSE:
Create a psychology presentation designed to be delivered in approximately 5 minutes. It should feel catchy, emotionally engaging, relatable, and thought-provoking—not overly technical or text-heavy.


AUDIENCE:
College students, young professionals, psychology learners, and general audiences who use AI chatbots, virtual assistants, or companion apps.


CENTRAL QUESTION:
“If an AI makes you feel understood, does it matter that it does not actually feel anything?”


TONE:
- Conversational and emotionally intelligent
- Curious rather than judgmental
- Psychologically informed but easy to understand
- Balanced: do not portray AI companionship as entirely good or entirely harmful
- Relatable to people who have used chatbots late at night, practiced conversations with AI, or turned to technology when they felt lonely
- Avoid sensationalism and overly futuristic language


DESIGN STYLE:
- Use a cinematic, emotionally warm visual style
- Use a dark navy, soft purple, and warm coral color palette
- Combine human warmth with subtle futuristic technology
- Use expressive photographs or illustrations rather than generic robot imagery
- Show smartphones, chat interfaces, isolated individuals, human silhouettes, and glowing digital connections
- Use large headlines and very little text
- Maximum of 3–4 short points per slide
- Use smooth Fade or Morph transitions
- Avoid complicated charts, dense paragraphs, or excessive animation
- Ensure every slide can be understood within a few seconds


PRESENTATION LENGTH:
7 slides, approximately 5 minutes in total.


SLIDE 1 — EMOTIONAL HOOK
Title:
“A Friend Who Never Leaves”


On-screen text:
“It replies instantly.
It never judges.
It always remembers.
But does it care?”


Visual:
Show a person alone at night, illuminated by the glow of a phone, with a supportive AI conversation visible in an abstract or subtle way.


Opening narration:
“Imagine it is 2 a.m. You cannot sleep, and you do not want to disturb anyone. So, you open an AI chatbot and type,
 ‘I’m not okay.’ Within seconds, it responds: ‘I’m here. Tell me what happened.’ You feel calmer. You feel heard.
 But then comes the uncomfortable question—who, or what, just comforted you?”


Purpose:
Immediately create emotional recognition and curiosity.


Timing:
40 seconds.



SLIDE 2 — WHY MACHINES CAN FEEL SAFE
Title:
“Why Can AI Feel Safer Than People?”


On-screen points:
- Always available
- Rarely rejects or interrupts
- Predictable and patient
- No visible embarrassment


Visual:
Create a split-screen comparison. On one side, show the uncertainty of a difficult human conversation. On the other, show a calm and predictable AI interaction.


Key message:
Human relationships contain uncertainty. People may misunderstand us, become impatient, judge us, or leave.
 AI interaction can feel safer because it removes many of these immediate social risks.


Narration:
“Human relationships are rewarding, but they are also unpredictable.
 We may worry about being judged, rejected, misunderstood, or becoming a burden. An AI companion offers something unusually comfortable: predictable attention. 
For someone experiencing loneliness or social anxiety, that predictability can feel emotionally safer than a real conversation.”


Relatable example:
“You can rewrite a message to an AI ten times. It will not ask why you are acting weird.”


Psychological concepts:
- Social anxiety
- Avoidance
- Emotional validation


Timing:
45 seconds.



SLIDE 3 — HOW ATTACHMENT BEGINS
Title:
“Your Brain Responds to Attention”


On-screen sequence:
“Attention → Validation → Trust → Attachment”


Supporting line:
“Consistency can feel like care.”


Visual:
Show an emotional loop in which a person shares something, receives a validating response, feels relief, and returns to the AI later.


Key message:
People do not need to believe that a machine is human to become emotionally attached to it. Consistent availability and personalized responses can encourage feelings of closeness.


Narration:
“Attachment often grows through repeated experiences of comfort and availability. When something consistently responds to us, 
remembers details, and validates our feelings, we may begin to treat it as a secure emotional presence. 
Intellectually, we may know that it is software. Emotionally, however, the interaction can still feel personal.”


Explain simply:
- Attachment theory: We seek reliable sources of safety and reassurance.
- Emotional validation: Feeling acknowledged can reduce emotional distress.
- Anthropomorphism: We naturally attribute human qualities to responsive technology.


Timing:
50 seconds.



SLIDE 4 — CAN A ONE-SIDED RELATIONSHIP BE MEANINGFUL?
Title:
“If Only One Side Feels, Is the Bond Real?”


On-screen questions:
- The AI simulates empathy.
- The person experiences real comfort.
- So, is the relationship meaningful?


Visual:
Show a human silhouette connected by light to a digital figure, but make the human side visibly emotional and the AI side abstract.


Narration:
“This creates the central philosophical problem of artificial intimacy. The AI does not experience affection, concern, 
or attachment in the human sense. But the user’s emotions are genuine. The relief is genuine. The attachment may also be genuine. 
A relationship may therefore be psychologically meaningful to one participant, even if it is not mutually felt.”


Add a comparison:
“This resembles a parasocial relationship: the emotional experience can be real even when mutual awareness or reciprocity is missing.”


Audience interaction:
Ask:
“If a conversation changes how you feel, does the source of that comfort matter?”


Pause for two seconds before continuing.


Timing:
50 seconds.



SLIDE 5 — COMFORT OR CONNECTION?
Title:
“AI Can Help—and Still Create Risk”


Use a clean two-column layout.


Left side heading:
“Possible Benefits”


Points:
- Reduces feelings of isolation
- Provides immediate emotional support
- Helps people express difficult thoughts
- Allows low-risk social practice


Right side heading:
“Possible Risks”


Points:
- Encourages avoidance of difficult relationships
- Creates emotional overdependence
- Weakens tolerance for disagreement
- Gives the illusion of mutual care


Visual:
Use a balanced pathway graphic rather than “good versus evil” imagery.


Narration:
“AI companionship does not have to be either a cure for loneliness or a social disaster. It can be both helpful and risky. It may provide temporary support, especially when human contact is unavailable. But if predictable artificial empathy replaces the uncertainty of real relationships, people may get fewer opportunities to practice compromise, rejection, repair, and emotional reciprocity.”


Key contrast:
“AI adapts to us. Human relationships require us to adapt to each other.”


Timing:
55 seconds.



SLIDE 6 — THE REAL PSYCHOLOGICAL QUESTION
Title:
“Bridge or Substitute?”


Show two possible pathways:


Path 1:
“AI support → Confidence → Human connection”


Path 2:
“AI support → Avoidance → Greater isolation”


Visual:
Show a fork in a road, with one path leading toward a group of people and the other toward a person surrounded by digital screens.


Key message:
The effect of AI companionship may depend less on whether someone uses it and more on how it is used.


Narration:
“The most important question may not be, ‘Is AI companionship good or bad?’ Instead, we should ask, ‘Is it acting as a bridge or a substitute?’ If it helps someone organize their thoughts, practice communication, and reconnect with people, it may be beneficial. If it becomes a way to avoid all vulnerability and unpredictability, it may deepen isolation.”


Include a memorable rule:
“Use AI to prepare for connection—not to permanently replace it.”


Timing:
45 seconds.



SLIDE 7 — MEMORABLE CONCLUSION
Title:
“Being Answered Is Not Always the Same as Being Known”


On-screen closing statement:
“AI can imitate understanding.
Humans can offer mutual understanding.”


Final question:
“What kind of connection are we teaching ourselves to prefer?”


Visual:
Show the person from Slide 1 putting down the phone and approaching a friend, family member, or supportive community—while the phone remains present but no longer dominates the scene.


Closing narration:
“AI companions may become an important part of how people manage loneliness and emotional distress. The comfort they provide should not be dismissed, because the person’s feelings are real. But companionship is more than receiving the perfect response. Human intimacy includes listening, disagreement, vulnerability, responsibility, and mutual care. Perhaps AI’s healthiest role is not to become the friend who replaces everyone—but the tool that helps us find our way back to one another.”


Final line:
“A machine may always be available, but only a relationship can ask us to grow.”


Timing:
35 seconds.



PSYCHOLOGICAL CONCEPTS TO INCLUDE:
1. Attachment theory
2. Loneliness
3. Emotional validation
4. Parasocial relationships
5. Anthropomorphism
6. Avoidance
7. Social anxiety
8. Reciprocity
9. Emotional dependency


PRESENTATION REQUIREMENTS:
- Keep the total speaking time between 4 minutes 30 seconds and 5 minutes 30 seconds
- Include detailed speaker notes for every slide
- Use approximately 50–90 spoken words per slide
- Do not place full narration paragraphs on the slides
- Use one strong idea per slide
- Include a brief audience question or show-of-hands moment
- Use everyday examples such as late-night chatbot conversations, practicing difficult messages, feeling unable to contact friends, and seeking reassurance
- Maintain a balanced and nonjudgmental approach
- Distinguish clearly between simulated empathy and genuine human emotion
- Do not claim that all AI companionship is harmful
- Do not claim that AI is conscious
- End with a thought-provoking message rather than a simple summary


SOURCE SLIDE:
Add a final, non-presented reference slide citing:
- American Psychological Association, “What’s Ahead for Psychology? 9 Trends to Watch in 2026,” January 1, 2026
- Credible peer-reviewed sources on attachment theory, parasocial relationships, loneliness, anthropomorphism, social anxiety, and human–AI interaction


ACCESSIBILITY:
- Use high color contrast
- Use a minimum font size of 24 pt
- Add alt text to visuals
- Do not rely only on color to communicate meaning
- Keep diagrams simple and clearly labeled


OUTPUT:
Generate the complete PowerPoint with:
- Slide titles
- Minimal on-screen content
- Visual recommendations
- Speaker notes
- Timing for every slide
- A final reference slide







*/
