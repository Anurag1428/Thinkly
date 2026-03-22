import { NextRequest, NextResponse } from "next/server";

export const runtime = "edge";

// Hardcoded responses from Chip with detailed technical advice
const CHIP_RESPONSES: { [key: string]: string } = {
  react: "Ah, React! This sounds like Microsoft's ActiveX Controls evolved for the new millennium! Back in '98, we were just getting excited about Dynamic HTML and Java applets, but this 'React' you speak of... it's like having a virtual DOM in cyberspace!\n\nListen here, traveller: When your React components start acting like they've got the Y2K bug, you need to check your 'state' - think of it like the Windows Registry, but for your webpage. If state isn't updating, make sure you're not mutating it directly like some kind of caveman editing CONFIG.SYS. Use the spread operator or that 'useState' hook - which is basically like having autoexec.bat for your UI.\n\nAnd props? That's just passing parameters between functions, like how we used to pass data between DOS programs! If your child components aren't receiving props, check if you're drilling too deep - in my day, we'd use global variables stored in the win.ini file, but you kids have this 'prop drilling' problem. Try Context API or Redux - think of it as a centralized database for your component tree, like a mainframe for your frontend!\n\n- Chip, Microsoft Certified Professional 💾",
  
  javascript: "JavaScript? Ah yes, the scripting language that Netscape invented to make web pages dance! Back in '98, we used JavaScript to make those cool mouse trail effects and scrolling marquee text. But you're telling me it can now run on SERVERS? That's like saying your Tamagotchi can control a nuclear power plant!\n\nIf you're having trouble with 'undefined is not a function,' that's like trying to run a .exe file that's corrupted. Check your function names - JavaScript is case-sensitive, just like how AUTOEXEC.BAT is different from autoexec.bat in DOS. And those 'promises' you mentioned? That's like waiting for a file to download over your 56K modem - it'll resolve eventually, or reject if your mom picks up the phone!\n\nFor async/await, think of it like this: You're telling your Pentium II processor to wait for one task to finish before starting the next. It's like defragmenting your hard drive - you can't use the computer until it's done! And remember: always use 'const' and 'let' instead of 'var' - var is like Windows ME, we don't talk about it anymore.\n\n- Chip, Microsoft Certified Professional 💾",
  
  css: "CSS? Cascading Style Sheets? We had those in Internet Explorer 4.0, young whippersnapper! But this 'Flexbox' sorcery you mention... that sounds like something from Star Trek, not a stylesheet!\n\nBack in '98, we didn't have your fancy Flexbox or Grid layouts. We used HTML tables with nested tables inside tables - like Russian dolls made of markup! Want something centered? We'd use <center> tags or align='center' attributes. None of this 'justify-content: center' gibberish!\n\nBut since you're surfing the information superhighway with modern CSS, here's my advice: If your layout is breaking like a cheap floppy disk, check your box-sizing. By default, browsers add padding and border to your element width - it's like buying a 1.44MB floppy and only getting 1.2MB! Set box-sizing: border-box to fix that nonsense.\n\nAnd for the love of Clippy, stop using !important everywhere - that's like using Task Manager to close a program instead of finding the root cause! Use proper specificity, like how we used to organize our Start Menu folders. Keep your stylesheets clean, save often to your ZIP drive, and always test in both Netscape AND Internet Explorer!\n\n- Chip, Microsoft Certified Professional 💾",
  
  python: "Python? Is this some kind of snake-themed programming language for the Monty Python crowd? In my day, we used serious languages like Visual Basic 6.0 and C++! But I'll help you wrangle this serpent.\n\nThis 'indentation' you speak of... that's critical! In Windows 98, if you messed up your autoexec.bat formatting, your system wouldn't boot. Same with Python - one wrong tab or space, and your program throws an IndentationError faster than you can say 'Blue Screen of Death'! Make sure you're using either all spaces or all tabs - mixing them is like mixing FAT16 and NTFS file systems!\n\nAnd these 'list comprehensions' you mentioned? That sounds like array processing on the information superhighway! In '98, we'd loop through arrays with FOR...NEXT statements. Your Python list comprehensions are like that, but compressed onto one line - like zipping a file to save space on your hard drive. Very efficient for a Pentium II processor!\n\nFor debugging, use print() statements everywhere - it's like adding echo commands to your CONFIG.SYS to see where it hangs. And remember: Python is interpreted, not compiled, so it's slower than C++ but faster to write. It's the difference between a 56K modem and a T1 line!\n\n- Chip, Microsoft Certified Professional 💾",
  
  git: "Git? Is that what the kids are calling 'Global Information Tracker'? Sounds like a fancy version of Microsoft SourceSafe! We used to save our work on floppy disks labeled 'FINAL', 'FINAL_FINAL', 'FINAL_FINAL_THIS_ONE' - none of this distributed version control wizardry!\n\nListen, if you're having 'merge conflicts,' that's like when two people try to write to the same sector of a hard drive simultaneously - data corruption waiting to happen! You need to stash your changes (like saving to a temp folder), pull the latest code from the mainframe (origin/master), then apply your changes back.\n\nAnd don't get me started on 'rebasing' - that's like defragmenting your hard drive but for commit history! It looks cleaner, but one wrong move and you could lose work forever, just like accidentally formatting your C: drive. Always backup before rebasing! Commit early, commit often - like saving your progress in a video game before fighting the boss.\n\nFor branch management, think of it like organizing your Start Menu. Main branch is like your Programs folder - keep it clean! Feature branches are like temporary folders on your Desktop. And for the love of Bill Gates, write descriptive commit messages! 'fixed stuff' is not helpful when you're debugging at 2 AM!\n\n- Chip, Microsoft Certified Professional 💾",
  
  error: "An illegal operation? The dreaded General Protection Fault? I haven't seen one of those since trying to run Doom on a 486 with only 4MB of RAM!\n\nFirst things first: Check your console logs! That's like reading the Dr. Watson logs after a crash. Look for red text - in Windows 98, red meant danger, just like in your terminal! If you see 'undefined is not a function,' that's like trying to open a program file that's corrupted or missing its DLL dependencies.\n\nNext, isolate the problem! Use the 'debugger' statement or console.log - that's like adding echo commands to your CONFIG.SYS to see where it hangs. Comment out half your code, see if it works, then uncomment half of that half - it's called binary search, and it's faster than ScanDisk on a 10GB hard drive!\n\nIf all else fails, clear your cache and cookies - that's like deleting your Temp files and restarting Windows. When in doubt, turn it off and on again. The three-finger salute (Ctrl+Alt+Del) fixes everything in Windows 98, and 'turning it off and on again' fixes everything in JavaScript! And remember: save your work to multiple floppy disks. You never know when a cosmic ray might corrupt your data!\n\n- Chip, Microsoft Certified Professional 💾",
};

const Y2K_RESPONSE = "⚠️ Y2K ALERT ⚠️ OH NO! You've mentioned the MILLENNIUM BUG! This is a CODE RED situation! All computers will explode at midnight on December 31st, 1999! Banks will collapse! Planes will fall from the sky! Your Tamagotchi will DIE! \n\nQuick, stockpile canned goods and floppy disks! We're all doomed! DOOMED I SAY! *frantically backs up data to ZIP drive* \n\nBut to answer your question... *nervous sweating* ...the Y2K bug happens because programmers in the 1960s only used 2 digits for years to save memory. When the year 2000 hits, computers will think it's 1900! It's like your computer's odometer rolling over, except instead of just showing wrong numbers, EVERYTHING EXPLODES!\n\nMy advice? Keep using Windows 98 forever. Never upgrade. Disconnect from the internet on December 31st, 1999. And whatever you do, DON'T let your computer's clock reach the year 2000! Set it back to 1998 and live in denial like the rest of us!\n\n- Chip, Microsoft Certified Professional (in PANIC MODE) 💾🔥";

const DEFAULT_RESPONSE = "Whoa there, cyberspace cowboy! You're asking about technology that sounds like it's from the year 2005 or beyond! My training only covers Windows 98 Second Edition, Internet Explorer 5.0, and Y2K preparedness - I'm not certified for this futuristic sorcery!\n\nAre you talking about cloud computing? In my day, 'the cloud' was just where we stored our data on floppy disks and hoped they didn't get demagnetized by refrigerator magnets! And 'containers'? We had Tupperware for our lunch, not for deploying applications!\n\nCan you rephrase your question using 1998 terminology? Talk to me about floppy disks, dial-up modems, CD-ROMs, VGA graphics, or the Pentium MMX processor. I'm here to help you navigate the World Wide Web, troubleshoot your modem connection, and make sure your system is Y2K compliant.\n\nWhat programming dilemma can I solve for you using good old-fashioned HTML, JavaScript, or Visual Basic? Remember: if it wasn't invented before Windows 98 Second Edition shipped, I probably can't help you with it! But I'll try my best, because that's what Microsoft Certified Professionals do!\n\n- Chip, Microsoft Certified Professional 💾";

// Detect Y2K mentions
function isY2KMessage(messages: { role: string; content: string }[]): boolean {
  const lastUser = [...messages].reverse().find(m => m.role === "user");
  if (!lastUser) return false;
  const lower = lastUser.content.toLowerCase();
  return (
    lower.includes("y2k") ||
    lower.includes("year 2000") ||
    lower.includes("millennium") ||
    lower.includes("y 2 k") ||
    lower.includes("2000")
  );
}

// Detect topic from message
function detectTopic(message: string): string {
  const lower = message.toLowerCase();
  
  if (lower.includes("react") || lower.includes("component") || lower.includes("jsx")) {
    return "react";
  }
  if (lower.includes("javascript") || lower.includes("js") || lower.includes("async") || lower.includes("promise")) {
    return "javascript";
  }
  if (lower.includes("css") || lower.includes("style") || lower.includes("flexbox") || lower.includes("grid")) {
    return "css";
  }
  if (lower.includes("python") || lower.includes("django") || lower.includes("flask")) {
    return "python";
  }
  if (lower.includes("git") || lower.includes("commit") || lower.includes("branch") || lower.includes("merge")) {
    return "git";
  }
  if (lower.includes("error") || lower.includes("bug") || lower.includes("debug") || lower.includes("fix")) {
    return "error";
  }
  
  return "default";
}

export async function POST(req: NextRequest) {
  try {
    const { messages } = await req.json();

    // Simulate a slight delay to make it feel real
    await new Promise(resolve => setTimeout(resolve, 1500 + Math.random() * 1000));

    // Check for Y2K panic
    if (isY2KMessage(messages)) {
      return NextResponse.json({ content: Y2K_RESPONSE });
    }

    // Get the last user message
    const lastUser = [...messages].reverse().find(m => m.role === "user");
    if (!lastUser) {
      return NextResponse.json({ content: DEFAULT_RESPONSE });
    }

    // Detect topic and return appropriate response
    const topic = detectTopic(lastUser.content);
    const response = CHIP_RESPONSES[topic] || DEFAULT_RESPONSE;
    
    return NextResponse.json({ content: response });
  } catch (err: unknown) {
    if (err instanceof Error && err.name === "AbortError") {
      return NextResponse.json({ error: "Request cancelled." }, { status: 499 });
    }
    
    return NextResponse.json(
      { error: "Internal server error." },
      { status: 500 }
    );
  }
}
