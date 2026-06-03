import os
import json

file_path = r'C:\Users\Owner\OneDrive\GitHub\coaching-website\src\data\articles.js'

with open(file_path, 'r', encoding='utf-8') as f:
    content = f.read()

# Use raw strings or double braces for f-strings
full_content = r"""
      <p class="lead">Fear can be rational or irrational. It can be small or serious. But one thing is almost always true: Fear gets stronger when it's vague.</p>
      
      <p>When you don't know exactly what you're afraid of — and why — your brain fills in the blanks with worst-case stories. The result is that fear feels bigger than it really is, and you feel smaller than you really are.</p>

      <h2>The First Rule of Fear: Vagueness Makes It Grow</h2>
      <p>Fear thrives in uncertainty. It's like throwing a bunch of blankets over an unknown animal in a dark room. In the dark, it looks huge and terrifying. But when you turn on the light and remove the blankets, you finally see what's actually there.</p>
      <p>It might be a mouse. It might be a dog. It might even be a bear. But even if it's a bear, it's less scary when it's clearly seen — because now you're dealing with reality, not amplified imagination. This is why the first skill in calming fear isn't motivation. It's <strong>clarity</strong>.</p>

      <hr />

      <h2>Step 1: Identify the Fear Precisely (The “Why Chain”)</h2>
      <p>Start with a simple question: <em>What exactly am I afraid will happen?</em> Then ask: <em>Why does that scare me?</em></p>
      <p>And then again: <em>Why does that scare me?</em> You're not trying to be dramatic. You're trying to be accurate.</p>
      
      <div class="bg-gray-50 p-6 rounded-xl border border-gray-100 my-8">
        <h4 class="text-gray-900 font-bold mb-4">Examples of the Why Chain:</h4>
        <ul class="space-y-6">
          <li>
            <strong>Example 1: Fear of travel (discomfort-based)</strong>
            <p class="mt-1 text-gray-600">"I'm afraid to travel." Why? "I might get stuck at customs, sit next to someone unpleasant, or lose my bags." Why does that scare me? "Because discomfort and chaos feel unbearable, and I hate feeling trapped."</p>
          </li>
          <li>
            <strong>Example 2: Fear of travel (mortality-based)</strong>
            <p class="mt-1 text-gray-600">"I'm afraid the plane might crash." Why is that scary? "Because I might die." Why is that scary? Possible deeper layers:
              <ul class="list-disc ml-6 mt-2 space-y-1">
                <li>I enjoy my life and don't want it to end.</li>
                <li>I'm scared of the unknown.</li>
                <li>I feel like I haven't accomplished what I want yet.</li>
                <li>I worry about how my family would manage without me.</li>
              </ul>
            </p>
          </li>
          <li>
            <strong>Example 3: Fear of speaking (shame-based)</strong>
            <p class="mt-1 text-gray-600">"I'm afraid to speak." Why? "I might mess up." Why does that scare me? "People might judge me." Why does that hurt? "Because I tie my worth to performance, and embarrassment feels like emotional injury."</p>
          </li>
        </ul>
      </div>
      <p>This is the "turning-on-the-light" moment. Once fear becomes specific, it becomes workable.</p>

      <h2>Step 2: The Survivability Question</h2>
      <p>Once you know what you're afraid of, ask one key question: <strong>If this happened, could I handle it?</strong></p>
      <p>Don't answer with a quick "yeah probably." Actually picture it: It happens. Then what do you do next? Who do you contact? How do you cope? How do you recover?</p>
      <p>Most of the time, the honest answer becomes: <em>Yes. It would be uncomfortable — but I could handle it.</em> That single realization reduces fear because your brain stops treating the event as "un-survivable."</p>

      <div class="bg-blue-50 p-6 rounded-xl border border-blue-100 my-8">
        <h4 class="text-blue-900 font-bold mb-4">If the answer is "No, I couldn't handle it":</h4>
        <p>Good. Don’t panic — now you’re getting to the real engine of the fear. Ask: <strong>"What part feels un-handleable?"</strong> Usually the issue isn’t the event. It’s what the event means.</p>
        <div class="mt-4 space-y-2 italic text-blue-800">
          <p>You: "I'm terrified this will go wrong."</p>
          <p>The Survivability Question: "If that happened, could I handle it?"</p>
          <p>Fear: "No."</p>
          <p>You: "Specifically, what part is un-handleable?"</p>
          <p>Fear: "It would be humiliating. It would prove I'm incompetent." / "I'd feel helpless. I'd lose control." / "The emotional pain would be too intense."</p>
        </div>
        <p class="mt-4">Once you name the specific pain, you can target it.</p>
      </div>

      <h2>Step 3: If “I Can Handle It” Doesn't Land — Use One of These Tools</h2>
      <p>Different fears respond to different counter-tools. You can combine these:</p>
      <ul>
        <li><strong>1) The Capability Reminder:</strong> Ground yourself in reality: “Other normal people handle things like this. I’m not uniquely fragile.” This works best when it doesn't become self-attack. Use it as reality, not as a whip.</li>
        <li><strong>2) The Purpose Anchor (Make It Worth It):</strong> Sometimes fear is not "I can't handle it." It’s: "This isn’t worth the cost." If the reward becomes big enough, you’ll tolerate discomfort. Ask yourself:
          <ul class="list-disc ml-6 mt-2">
            <li>What would this unlock for my life?</li>
            <li>What would I gain if I got stronger here?</li>
            <li>What would future-me thank me for?</li>
          </ul>
        </li>
        <li><strong>3) The Exposure Ladder (Tolerance Training):</strong> Ask: What’s a smaller version of this fear that I could handle? Start there. Then gradually scale up. Your nervous system learns through evidence, not speeches.</li>
      </ul>

      <h2>Step 4: Two High-Power Methods for Fear That Feels Stuck</h2>
      <h3>A) The Time-Lapse Technique</h3>
      <p>Visualize the feared outcome happening — but don’t stop at the moment of impact. Keep going. Picture right after, the next day, next week, next month, and next year.</p>
      <p>This helps because:</p>
      <ol>
        <li>You start seeing a recovery path, not just catastrophe.</li>
        <li>You remember that painful events become a chapter, not your whole life.</li>
      </ol>
      
      <h3>B) The Rehearsal Script</h3>
      <p>Fear drops when you have plans. Ask: “If this goes wrong, what would I do?” Then rehearse it mentally. One-liners are surprisingly powerful because they give your brain an “escape hatch.”</p>
      <p>Example recovery line after a joke fails: <em>"Swing and a miss — moving on."</em></p>

      <h2>Step 5: Reality Checks That Shrink Fear Fast</h2>
      <p><strong>1) The Probability Reality Check:</strong> Ask: “What are the actual odds of this happening?” Fear often overestimates rare dangers and underestimates common ones.
        <ul class="list-disc ml-6 mt-2">
          <li>This is possible, but extremely unlikely.</li>
          <li>I’m treating a 0.01% risk like it’s 80%.</li>
        </ul>
      </p>
      <p><strong>2) The Fear Audit (Data Over Drama):</strong> Track fear like a scientist. What did I fear? Did it happen? How bad was it really? Over time, you discover:
        <ol class="list-decimal ml-6 mt-2">
          <li>Most feared outcomes never happen.</li>
          <li>When they happen, they’re not as catastrophic as predicted.</li>
          <li>The rumination causes more suffering than the event.</li>
        </ol>
      </p>
      <p class="mt-4"><strong>Warning:</strong> Sometimes fear causes what you fear (e.g., getting defensive triggers the conflict you feared). The Fear Audit catches this loop early.</p>

      <h2>Step 6: The Root Fix — Shift the Beliefs That Create Anxiety</h2>
      <p>Sometimes anxiety is powered by deeper life assumptions. Change the assumption and the fear weakens:</p>
      <ul>
        <li><strong>1) The Success Reframing:</strong> If success means perfect outcomes, life is a threat. If success means effort, learning, and consistency, you feel safer trying. Effort is relative to your capacity that day—five minutes of progress under load is a huge win.</li>
        <li><strong>2) The Discomfort Acceptance Rule:</strong> If your life rule is "pain must be avoided," fear is constant. If you accept: "growth includes discomfort," then discomfort becomes information, not danger.</li>
        <li><strong>3) The Certainty Release:</strong> Stop demanding guarantees. A better question than “Will I succeed?” is “Does this matter enough that I should take the next step?”</li>
        <li><strong>4) Mortality-Related Fear:</strong> Make it specific. Is it fear of the unknown, unfinished life, family concerns, pain, or lost meaning? Work the specific layer.</li>
      </ul>

      <hr />

      <div class="bg-blue-50 p-8 rounded-2xl border border-blue-100 mt-12">
        <h3 class="text-blue-900 font-bold mb-4 text-center">A Simple Summary You Can Use Anytime</h3>
        <p class="text-blue-800">
          When fear hits, run this sequence:
          <ol class="list-decimal ml-6 mt-4 space-y-2">
            <li><strong>The Why Chain:</strong> What am I afraid will happen — exactly? Why does that scare me — really?</li>
            <li><strong>The Survivability Question:</strong> If it happened, could I handle it?</li>
            <li><strong>If not, use one tool:</strong> Exposure Ladder (make it smaller), Purpose Anchor (make it worth it), Rehearsal Script (plan the coping path), Time-Lapse Technique (visualize recovery), Probability Reality Check (check odds), Fear Audit (track predictions vs reality).</li>
            <li><strong>If fear is recurring:</strong> Shift the belief underneath it.</li>
          </ol>
        </p>
      </div>

      <div class="mt-12 p-6 bg-gray-50 rounded-xl border border-gray-100 italic">
        <h4 class="text-gray-900 font-bold not-italic mb-2">Coaching Note</h4>
        <p>If you want help applying this to your exact fear patterns, coaching can speed it up by identifying your personal why chain faster, finding hidden meaning layers, and building a repeatable system that works under pressure.</p>
      </div>
"""

full_faqs = [
    {
        "question": "What causes fear to feel so intense?",
        "answer": "Fear feels intense when it's vague and when your brain treats the outcome as catastrophic or un-handleable. Clarity and a coping plan reduce intensity because the nervous system stops treating the situation as unknown survival danger."
    },
    {
        "question": "How do I calm fear quickly in the moment?",
        "answer": "Get specific: name what you fear will happen, then use The Survivability Question (“If it happened, could I handle it?”). Visualize the next steps. If needed, use a short Rehearsal Script or a prepared line to reduce uncertainty."
    },
    {
        "question": "What is The Why Chain technique for anxiety?",
        "answer": "The Why Chain is a structured way to uncover the deeper meaning behind fear. You repeatedly ask why the situation is scary until you reach the real driver—often shame, helplessness, pain, loss of control, or identity threats."
    },
    {
        "question": "What if I truly can't handle the feared outcome?",
        "answer": "Then the next step is to identify what part feels un-handleable and build capacity. You can use The Exposure Ladder (graded exposure), rehearsal, support systems, and small-step tolerance training to expand what your nervous system can tolerate."
    },
    {
        "question": "How does visualization help anxiety?",
        "answer": "Visualization helps when it's done using The Time-Lapse Technique: you imagine the feared event, then you imagine recovery over days and weeks. This teaches your brain that the fear has a path forward and doesn't last forever."
    },
    {
        "question": "Why do I keep fearing things that never happen?",
        "answer": "Because the brain is designed to predict danger, and it often overestimates rare threats. The Fear Audit—writing predictions and outcomes—corrects the brain with evidence and reduces repeated false alarms."
    },
    {
        "question": "Can fear create the outcome I'm afraid of?",
        "answer": "Yes. Fear can change your behavior in ways that trigger the feared result (defensiveness, avoidance, coldness, over-control). Tracking fear-driven behaviors helps you interrupt that loop early."
    },
    {
        "question": "What belief changes reduce anxiety long-term?",
        "answer": "Three big ones: The Success Reframing (effort over perfect results), The Discomfort Acceptance Rule (growth includes pain), and The Certainty Release (dropping the demand for guarantees)."
    }
]

faqs_js = json.dumps(full_faqs, indent=4)

new_article_obj = f'''    id: "why-chain",
    steps: [
      {{
        name: "Identify the fear precisely (The Why Chain)",
        text: "Name what you fear will happen—exactly—then ask 'Why does that scare me?' repeatedly until you reach the real meaning layer driving the fear."
      }},
      {{
        name: "Ask the Survivability Question",
        text: "If the feared outcome happened, could you handle it? Visualize what you would do next. If it feels un-handleable, identify which part feels impossible and what it means about you or your life."
      }},
      {{
        name: "Choose the right counter-tool",
        text: "Use a targeted tool based on the fear type: capability reminders, purpose anchoring (make it worth it), or graded exposure (Exposure Ladder) to build tolerance through evidence."
      }},
      {{
        name: "Use high-power methods for fear that feels stuck",
        text: "Apply the Time-Lapse Technique (visualize the event and recovery over time) and/or a Rehearsal Script (plan what you'll do if it goes wrong)."
      }},
      {{
        name: "Run fast reality checks",
        text: "Use the Probability Reality Check (actual odds) and the Fear Audit (track predictions vs outcomes) to correct the brain with evidence and shrink repeated false alarms."
      }},
      {{
        name: "Shift the belief underneath recurring anxiety",
        text: "Update the deeper assumptions that generate fear long-term: redefine success (effort over perfect outcomes), accept discomfort as part of growth, and release the demand for certainty."
      }}
    ],
    title: "The Why Chain",
    subtitle: "A 6-Step System to Dismantle Irrational Fear",
    slug: "why-chain",
    excerpt: "Fear thrives in uncertainty. Discover the Why Chain system for turning vague anxiety into clear, workable meaning.",
    categories: ["Emotional Intelligence", "Regulation"],
    content: `{full_content}`,
    faqs: {faqs_js}'''

# Find the start of the why-chain object manually
start_pos = content.find('id: "why-chain",')
if start_pos != -1:
    # Look back for the opening brace of this object
    obj_start = content.rfind('{', 0, start_pos)
    # Look forward for the closing brace of this object
    obj_end = content.find('faqs: [', start_pos)
    if obj_end != -1:
        # Find the end of the faqs array
        array_end = content.find(']', obj_end)
        if array_end != -1:
            # Find the final closing brace
            final_brace = content.find('}', array_end)
            if final_brace != -1:
                # Reconstruct
                new_content = content[:obj_start] + '{\n' + new_article_obj + '\n  }' + content[final_brace+1:]
                with open(file_path, 'w', encoding='utf-8') as f:
                    f.write(new_content)
                print("Successfully updated why-chain with FULL content and FAQs")
            else:
                print("Could not find final brace")
        else:
            print("Could not find array end")
    else:
        print("Could not find faqs start")
else:
    print("Could not find why-chain id")
