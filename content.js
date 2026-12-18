// ============================================================
//  CD3 CONSTRUCTION & RENOVATION WEBSITE: EDITABLE CONTENT
//  Change the text inside the quote marks and save.
//  Tips: keep every quote mark, comma and bracket in place.
//  To use an apostrophe inside "double quotes", just type it: "We'll".
//  Most other page text (headlines, About us paragraphs) is in index.html.
// ============================================================

// ===== CONTACT INFO =====
// Fill these in before the site goes live. Keep the quote marks.
const CONFIG = {
  phone: "",            // e.g. "(312) 555-0123"
  email: "",            // e.g. "hello@cd3construction.com"
  license: "",          // e.g. "City of Chicago GC license #TGC000000"
  formEndpoint: "/"     // "/" sends requests to Netlify Forms. Leave as is.
};

// ===== "WHAT WE BUILD" (How we bid page) =====
// Each line: ["Title","Description"],
const services = [
  ["Kitchens","Layout changes, cabinets, counters, lighting, appliances. Wall removals with engineered beams."],
  ["Bathrooms","Full gut remodels, tile showers, tub-to-shower conversions, new plumbing and venting."],
  ["Basements","Finished living space, egress, waterproofing coordination, laundry and bath additions."],
  ["Additions + structural","Load-bearing wall removal, beams and posts, rear additions, dormers."],
  ["Porches + decks","Chicago back porches rebuilt to code, front stoops, decks and stairs."],
  ["Whole-home + 2-flats","Gut rehabs, 2-flat conversions and updates, unit turnovers for owners and investors."]
];

// ===== PROJECT FILTER BUTTONS (Projects page) =====
// First one must stay "All". Each project's area (below) must match one of these.
const areas = ["All","Kitchens","Bathrooms","Basements","Living spaces","Bedrooms + storage","Laundry + entry","Exterior","Structural"];

// ===== PROJECT IDEAS (Projects page) =====
// Each line: ["photo-file-name (in img folder, no .jpg)","Area","Title","Description",["Tag","Tag"]],
const projects = [
  ["kitchen-remodel","Kitchens","Full kitchen remodel","New layout, cabinets, counters, lighting and flooring, start to finish.",["Cabinets","Quartz or stone","Lighting","Flooring"]],
  ["kitchen-island","Kitchens","Kitchen island + refresh","Add an island with seating, new counters and a hood, while keeping the layout that works.",["Island","Range hood","Backsplash","Pendants"]],
  ["bath-remodel","Bathrooms","Primary bathroom remodel","Freestanding tub, glass shower and a new vanity, with plumbing and venting brought up to date.",["Tile","Glass shower","Vanity","Plumbing"]],
  ["walk-in-shower","Bathrooms","Tub-to-shower conversion","Swap a tired tub for a walk-in tile shower with a niche and frameless glass.",["Walk-in shower","Niche","Waterproofing","Glass"]],
  ["basement-family","Basements","Finished basement family room","Turn bare concrete and block into a warm family room with recessed lighting.",["Framing + drywall","Lighting","Flooring","Egress"]],
  ["basement-rec","Basements","Basement rec room + bar","A place to watch the game: media wall, bar area, durable floors and storage.",["Media wall","Bar","Ceiling","Storage"]],
  ["open-floor-plan","Structural","Wall removal + open floor plan","Take out a wall between rooms with an engineered beam, then patch floors and ceilings.",["Engineered beam","Permits","Floor patch","Drywall"]],
  ["living-room","Living spaces","Living room makeover","New floors, trim, lighting and paint to bring an older room up to date.",["Hardwood","Trim","Recessed lights","Paint"]],
  ["fireplace","Living spaces","Fireplace surround + mantel","Reface a dated fireplace with brick, stone or tile and a new wood mantel.",["Masonry or tile","Mantel","Built-ins"]],
  ["stairs","Living spaces","Stairs + railings","Replace carpeted stairs and old spindles with hardwood treads and new railings.",["Treads","Railings","Newel posts"]],
  ["bedroom","Bedrooms + storage","Primary bedroom suite","Rework a bedroom with new floors, lighting and a built-in desk or wardrobe.",["Flooring","Built-ins","Lighting"]],
  ["closet","Bedrooms + storage","Walk-in closet","Turn a spare corner or small room into a walk-in closet with built-in shelving.",["Framing","Shelving","Lighting"]],
  ["office","Bedrooms + storage","Home office","A quiet, well-lit office with built-in storage and plenty of outlets.",["Built-ins","Electrical","Lighting"]],
  ["laundry","Laundry + entry","Laundry room","Move laundry upstairs or redo the room with cabinets, a folding counter and a utility sink.",["Plumbing","Cabinets","Venting"]],
  ["mudroom","Laundry + entry","Mudroom + entry built-ins","Lockers, a bench and hooks at the back door, so coats and boots have a home.",["Lockers","Bench","Durable floor"]],
  ["porch","Exterior","Front porch rebuild","New decking, railings, columns and steps on a front porch, built to code.",["Decking","Railings","Columns","Steps"]],
  ["covered-porch","Exterior","Covered porch or deck","Add a covered porch or deck off the back of the house for outdoor living.",["Framing","Roof","Decking"]],
  ["addition","Structural","Additions + second stories","More room without moving: rear additions, dormers and second-story builds.",["Foundation","Framing","Roofing","Permits"]]
];

// ===== "PROJECT TYPE" DROPDOWN (request form) =====
const types = ["Kitchen","Bathroom","Basement","Living spaces","Bedroom / closet / office","Laundry / mudroom","Porch / deck","Addition / structural","Whole-home / 2-flat","Other"];

// ===== "WHAT'S IN EVERY BID" (How we bid page) =====
const inc = [
  ["Scope by trade","Demo, framing, plumbing, electrical, finishes: each trade's work written out so nothing is assumed."],
  ["Materials + allowances","What's included, with allowances for the things you pick, like tile, fixtures and appliances."],
  ["Permits + inspections","Which permits the job needs and who pulls them. We do."],
  ["Contingency, shown separately","Money set aside for surprises behind walls, on its own line, never hidden in the price."],
  ["Schedule","Start date, major milestones and how long you'll be without a kitchen or bath."],
  ["Payment schedule","A deposit to get started, then monthly or milestone-based billing, spelled out in your contract."]
];

// ===== KITCHEN BID SECTIONS LIST (How we bid page) =====
const lines = ["Demolition + haul-away","Framing + structural","Plumbing rough + finish","Electrical + lighting","Drywall + paint","Cabinets + install","Countertops","Tile + backsplash","Flooring","Appliance install","Permits + inspections","Cleanup + protection"];

// ===== 5 STEPS (How we bid page) =====
const steps = [
  ["Call + site walk","We talk through the project, then walk it with you, measure and look behind the walls where we can."],
  ["Line-item bid","Within about a week: every cost broken out, allowances listed, contingency shown on its own line."],
  ["Contract + permits","Signed scope, price and schedule. We pull the permits and line up the subs."],
  ["Build","Protected floors, daily cleanup, daily photo updates and a weekly walkthrough with you. Changes only in writing."],
  ["Walkthrough","Final punch list together, inspections closed out, and our 18-month warranty in writing."]
];

// ===== SERVICE AREA TOWNS (How we bid page) =====
// The first one is highlighted in gold.
const towns = ["Chicago","Cook County suburbs","DuPage County","Lake County","Will County","Kane County","McHenry County","Oak Park","Evanston","Naperville","Schaumburg","Orland Park","Arlington Heights","Downers Grove","Joliet","Elgin"];

// ===== FAQ PAGE =====
// Groups of questions: ["Group name", [ ["Question?","Answer."], ... ]],
const faqs = [
 ["Getting started", [
  ["Is the site visit really free?","Yes. We walk the project, take measurements and send a written bid. No charge and no obligation."],
  ["How soon can you come out?","We call within one business day of your request to set a time, usually within the same week."],
  ["How long until I get a bid?","About a week after the site visit for most projects. Bigger jobs that need an engineer or a designer can take a little longer, and we'll tell you up front."],
  ["What areas do you work in?","We're based in Bartlett and work across Chicagoland: the city plus the suburbs in Cook, DuPage, Lake, Will, Kane and McHenry counties."]]],
 ["Pricing + payments", [
  ["Why is your bid broken out line by line?","So you can see exactly what you're paying for, compare it fairly, and decide where to spend or save. No single lump-sum number with nothing behind it."],
  ["What is the contingency line?","Older Chicago homes hide surprises behind walls. Contingency is money set aside for those, shown on its own line. If it isn't needed, you don't pay it."],
  ["What are allowances?","For things you pick yourself, like tile, fixtures and appliances, the bid includes a set amount. If your picks cost more or less, the price adjusts by the difference."],
  ["How do payments work?","A deposit is due before work starts. After that, we bill either monthly or as the project hits set milestones, like rough-in complete or cabinets installed. Your contract spells out which one and when each payment is due, so there are no surprises."]]],
 ["Permits + the job", [
  ["Do you pull the permits?","Yes. Every bid lists the permits the job needs, and we pull them and schedule the inspections."],
  ["Who does the work?","Our own team works on every job and steps in wherever it's needed, alongside subcontractors we'd hire for our own homes for trades like plumbing and electrical. We manage all of it, so you have one point of contact the whole time: the owner."],
  ["Can we live in the house during the job?","Usually, yes. We protect floors, close off work areas and clean up daily. For kitchens, we'll talk through how long you'll be without one."],
  ["How do changes work once we start?","Every change is written up with its price before the work is done. No surprise bills at the end."],
  ["Will I get updates?","Yes. You'll get photo updates from the site every day, and we'll walk the job with you once a week to show progress, answer questions and work through anything you'd like changed or addressed."]]],
 ["After the job", [
  ["What happens at the end?","We walk the finished work with you, make a punch list together, close out the inspections and fix every item on the list."],
  ["Do you warranty your work?","Yes. All work performed by CD3 comes with a standard 18-month warranty, in writing. Coverage for work done by our subcontractors depends on the trade, and we'll go over exactly what applies to your project before work begins. You also receive the manufacturer warranties for the products we install."]]]
];

// ===== VALUES (About page, right side) =====
const vals = [
  ["Straight numbers","A line-item bid you can read, with contingency on its own line."],
  ["Owner on every job","The person who bid your job is the person you call."],
  ["A clean jobsite","Protected floors, daily cleanup, and respect for the people living there."],
  ["Work we'd stand behind","Subs we'd hire for our own homes, and an 18-month warranty on our work, in writing."]
];
