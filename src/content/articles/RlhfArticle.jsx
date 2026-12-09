import { FileText, Folder } from 'lucide-react';
import { CodeCard } from '../../components/CodeCard';
import { RlhfPipelineDiagram } from './RlhfPipelineDiagram';

const loopImg = new URL('../../../images/rlhf-1.webp', import.meta.url).href;
const stepsImg = new URL('../../../images/rlhf-2.webp', import.meta.url).href;

const rewardCode = `def reward(final_answer: str) -> float:
    """1 if the model's final answer is right, 0 if it isn't."""
    # In training, every problem carries its own answer key; this one's is 9.
    after_lunch = 23 - 20    # step 1: 3 apples left
    total = after_lunch + 6  # step 2: 9 apples
    return 1.0 if final_answer.strip() == str(total) else 0.0`;

const scratchpad = `They had 23 apples and bought 6 more, so 29.
Wait, this is wrong. They used 20 to make lunch first.
Let me take a step back and do it in two steps.
Step 1: 23 - 20 = 3 apples left after lunch.
Step 2: 3 + 6 = 9.
Answer: 9`;

const p = { marginTop: '1rem' };
const figure = { width: '100%', height: 'auto', borderRadius: '16px', border: '1px solid var(--border)' };

export function RlhfArticle() {
  return (
    <>
      <figure className="q-folder" aria-label="The question">
        <div className="q-folder__tab">
          <Folder size={16} strokeWidth={1.75} aria-hidden="true" />
          word-problem
        </div>
        <div className="q-folder__body">
          <div className="q-file">
            <div className="q-file__head">
              <FileText size={16} strokeWidth={1.75} aria-hidden="true" />
              question.txt
            </div>
            <div className="q-file__group">
              <p className="q-file__text q-file__text--question">
                The cafeteria had 23 apples. If they used 20 to make lunch and bought 6 more, how many apples do they have?
              </p>
            </div>
          </div>
        </div>
      </figure>

      <p className="article-lead">
        In 2022, Google researchers first showed a large language model a different word problem with only its final answer, and none of the steps that led to it. Then they asked it this one. It copied the pattern, skipped the steps, and said, &quot;The answer is 27.&quot; The right answer is 9: take away the 20 apples used for lunch (23 &minus; 20 = 3), then add the 6 bought (3 + 6 = 9). To train a model to answer better, you need a way to score its answers, and how you score depends on the kind of question. The same apples can show both kinds, so this article asks a model two different questions about them:
      </p>
      <ol className="bullet-list" style={p}>
        <li>
          <strong>The count:</strong> &quot;How many apples do they have?&quot; It has one right answer, 9, and a few lines of code can check it.
        </li>
        <li>
          <strong>The explanation:</strong> &quot;Explain the answer to a friend who finds word problems confusing.&quot; It has no single right answer, only better and worse ones, and only a person can judge which is better.
        </li>
      </ol>
      <p style={p}>
        Each question needs its own kind of reinforcement learning. For the explanation, you ask people which answer they prefer. For the count, you check the answer against the truth.
      </p>


      <section className="article-panel">
        <h2>Why a model says 27</h2>
        <p>
          A raw language model is trained to do one thing: predict the next token, a word or a piece of one. Asked about the apples, it went straight to a number. Nobody can say exactly how it landed on 27, but it never wrote down the two steps the question needs: 23 &minus; 20 = 3, then 3 + 6 = 9. It went straight from the question to a number. It was trained only to guess the next word, and after a maths question, the next word is usually a number. So it wrote one. When they showed it the same example with the working spelled out, it wrote its own steps too, &quot;23 &minus; 20 = 3 &hellip; 3 + 6 = 9&quot;, and got 9. Wei and colleagues called this chain-of-thought prompting.
        </p>
        <p style={p}>
          Worse, the model only moves forward. Once it has written &quot;27&quot;, that token is part of the text it continues from, and nothing in its training specifically rewarded it for stopping to check. It picked up a little of that habit from human writing, but not reliably.
        </p>
        <p style={p}>
          Reinforcement learning (RL) is how you change a model&apos;s habits: let it try, score what it produced, and nudge it towards whatever scored well. The hard part is the score, and our two apple questions need different ones. For the explanation, all you can do is ask people which answer they prefer. For the count, you can check whether the answer is right.
        </p>
      </section>

      <section className="article-panel">
        <h2>The first fix: ask people which answer they prefer</h2>
        <p>
          For most of what people ask a chat model, there&apos;s no formula for a good answer. Take the explanation for a friend who finds word problems confusing. Nobody can write &quot;clear&quot; or &quot;helpful&quot; down as a rule, but people can tell an explanation that makes it click from one that buries the friend in formulas when they see it.{' '}
          <span className="term-tip" tabIndex={0} aria-describedby="tip-reinforcement-learning">
            Reinforcement Learning
            <span id="tip-reinforcement-learning" role="tooltip" className="term-tip__bubble">
              Through this process, an A.I. system can learn behavior through extensive trial and error. By working through thousands of math problems, for instance, it can learn which methods lead to the right answer and which do not. Researchers have designed feedback mechanisms that show the system when it has done something right and when it has done something wrong.
              <span style={{ display: 'block', marginTop: '0.75rem' }}>
                Reinforcement learning is the method that companies use to build reasoning systems.
              </span>
            </span>
          </span>{' '}
          from Human Feedback (RLHF) turns that judgment into a score. People compare the model&apos;s answers and pick the better ones, and the model is tuned to produce more of what they picked.
        </p>

        <div style={{ margin: '1.75rem 0 0' }}>
          <img
            src={loopImg}
            alt="How RLHF works: collect human preferences, then optimise the model for those preferences, in a loop"
            style={figure}
          />
        </div>

        <p style={{ marginTop: '1.75rem' }}>
          OpenAI&apos;s InstructGPT work (
          <a href="https://arxiv.org/abs/2203.02155" target="_blank" rel="noreferrer">
            Ouyang et al., 2022
          </a>
          ) laid out the recipe in three steps.
        </p>
        <div className="rlhf-split">
        <ol className="bullet-list" style={p}>
          <li>
            <strong>Show it how.</strong> A labeller writes a good answer to a prompt, such as a clear explanation of the apple count for a friend who finds word problems confusing, and the model is fine-tuned on many such examples. This is supervised fine-tuning (SFT).
          </li>
          <li>
            <strong>Teach a judge.</strong> The model writes several answers to the same prompt, say four explanations of the apple count, and a labeller ranks them from best to worst. Those rankings train a second model, the <mark className="highlight-green">reward model</mark>, which learns to score answers the way a person would.
          </li>
          <li>
            <strong>Practise against the judge.</strong> Now the model practises on its own. You take a copy of the <mark className="highlight-brown">SFT model</mark> and give it a new question. It writes an answer, and the <mark className="highlight-green">reward model</mark> gives that answer a score. A method called proximal policy optimisation (PPO) then adjusts the copy slightly, so that next time it is a little more likely to write the kind of answer that scored well. Then comes another question, and another, thousands of times. Each round makes the copy a little better, and by the end it has changed so much that it gets a new name: the <mark className="highlight-red">RLHF model</mark>. InstructGPT is one. No person has to watch any of this, because the <mark className="highlight-green">reward model</mark> does the judging.
            <p style={{ marginTop: '0.5rem' }}>
              Why train a copy? So that the original <mark className="highlight-brown">SFT model</mark> stays unchanged, as a reference. The <mark className="highlight-green">reward model</mark> isn&apos;t perfect, and the copy could learn to fool it, for example with strange or rambling text that happens to get a high score. To prevent that, PPO keeps comparing the copy with the original. If the copy starts writing answers the original never would, it loses points, even when the judge liked them.
            </p>
          </li>
        </ol>

        <RlhfPipelineDiagram />
        </div>

        <p style={p}>
          The pipeline doesn&apos;t have to stop at the <mark className="highlight-red">RLHF model</mark>. The dashed line in the diagram shows steps 2 and 3 running again. This time the <mark className="highlight-red">RLHF model</mark> writes the answers, a labeller ranks them as before, and those rankings train a new judge. Step 3 then runs again on a copy of the <mark className="highlight-red">RLHF model</mark>, with the new judge doing the scoring. Why go round again? The first judge learned only from answers the <mark className="highlight-brown">SFT model</mark> wrote. As the model improves, it starts writing new kinds of answers that the judge never saw while it was learning. Faced with something unfamiliar, the judge is more likely to get the score wrong, rating a poor answer highly or a good answer poorly. It&apos;s like a teacher who has only ever marked beginners&apos; essays and is suddenly handed advanced ones. Fresh rankings from people show the judge what good and bad look like at the model&apos;s new level. That&apos;s why the loop exists: it keeps the judge and the model improving together.
        </p>

        <div style={{ margin: '1.75rem 0 0' }}>
          <img
            src={stepsImg}
            alt="The three steps of RLHF: supervised fine-tuning on demonstrations, training a reward model from ranked comparisons, and optimising the policy with PPO"
            style={figure}
          />
        </div>

        <p style={{ marginTop: '1.75rem' }}>
          It worked. OpenAI reported that labellers preferred answers from a 1.3-billion-parameter InstructGPT model over those from the 175-billion-parameter GPT-3, a model more than 100 times larger. Feedback did more for usefulness than size did.
        </p>
        <p style={p}>
          The catch is that RLHF teaches a model to be liked, and being liked isn&apos;t the same as being right. For the explanation, that&apos;s fine: if people find it clear, it is clear. But suppose you used people&apos;s preferences for the count too. A labeller rushing through a hundred answers might pick a confident, friendly &quot;27&quot; over a clumsy but correct &quot;9&quot;. On a long maths proof or a page of code, they might miss the mistake entirely. The model would learn that sounding sure of itself earns praise, even when the answer is wrong.
        </p>
      </section>

      <section className="article-panel">
        <h2>The second fix: check the answer</h2>
        <p>
          For the count, nobody needs to vote. The answer is 9, and a few lines of code can check whether the model said so, once its final answer has been pulled out of the reply.
        </p>

        <CodeCard code={rewardCode} lang="python" file="reward.py" style={p} />

        <p style={{ marginTop: '1.75rem' }}>
          That is the whole judge. OpenAI previewed its o1 model in September 2024, and DeepSeek published R1 in January 2025. Both were trained with large-scale reinforcement learning. DeepSeek says R1 learned from maths and coding problems whose answers, like this one, can be checked automatically, then finished with a round of preference-based RL for everything else, so R1 uses both kinds of judge. o1 is widely thought to work much the same way.
        </p>
        <p style={p}>
          This is where chain of thought and RL meet, and they are different things. Chain of thought is a behaviour: the model writes its working before the answer, as it did when the Google researchers prompted it with worked examples. RL is a training method: try, score, adjust. Prompting can only ask for the working. With RL, the model writes its working, the check scores only the final answer, and over many attempts the model is pushed towards whatever kind of working tends to end in 9.
        </p>
        <p style={p}>
          A question this easy doesn&apos;t actually need RL; worked examples fixed it in 2022. o1 and R1 trained on thousands of competition maths and coding problems, where a prompted chain of thought falls apart after a few steps. Each one had its own answer key, and the model was rewarded for whatever habits of working kept reaching it. The apples are just the smallest version of that loop.
        </p>
        <p style={p}>
          The purest test was a version called R1-Zero. It got no worked examples at all, only a reward for a correct final answer and a neat format.
        </p>
        <p style={p}>
          Rather than mimicking human reasoning, which might be flawed, the model figured out for itself what good reasoning steps looked like. It did this by seeing which steps led to objectively correct answers. The best RL systems involve rewards that derive not from subjective human choices but from an objective ground truth. Reasoning steps lead to the right answer to a math or logic problem. The beauty of targeting these topics was that the reward signal could be crystal clear. Math and logic questions have right or wrong answers.
        </p>
        <p style={p}>
          R1-Zero shows how far a checkable reward alone can go. Over training, its score on AIME 2024, a hard American maths competition, rose from about 16% to over 70% on a first try. Its chains of thought grew longer on their own, and the researchers flagged an &quot;aha moment&quot; where the model stopped mid-solution to re-evaluate. (A later study found the same self-checking moments in the base model before RL, so RL may be strengthening the habit rather than inventing it.) Nobody wrote a rule saying &quot;check your answer&quot;; the prompt only asked the model to think before answering. Checking seems to have earned more rewards than guessing.
        </p>
        <p style={p}>
          OpenAI&apos;s announcement says RL taught o1 to hone its chain of thought. People who worked on these models put the rest more vividly.
        </p>
        <p style={p}>
          Through RL, the model learns to hone its chain of thought (the working it writes out before it answers) and refine the strategies it uses. The system&apos;s ability to ruminate, to backtrack and self-correct, is eerily human. After all, backtracking was antithetical to traditional LLMs, which were trained to look forward. They&apos;re just kind of like, &quot;predict next token, predict next token.&quot; The reasoning models are different.
        </p>
      </section>

      <section className="article-panel">
        <h2>What the scratchpad shows</h2>
        <p>
          DeepSeek&apos;s R1 shows users its full chain of thought. OpenAI&apos;s researchers could read o1&apos;s, though users see only a summary.
        </p>
        <p style={p}>
          Reading the chains of thought, you could see that when it got stuck, it would say, &quot;<mark className="highlight-green">Wait, this is wrong. Let me take a step back. Let me figure out the right path forward.</mark>&quot;
        </p>
        <p style={p}>
          On the apples, a chain of thought like that might run as follows. This one is written to illustrate the pattern, not copied from a real model.
        </p>

        <CodeCard code={scratchpad} lang="text" file="scratchpad (illustrative)" style={p} />

        <p style={{ marginTop: '1.75rem' }}>
          Researchers could &quot;read the mind&quot; of the models by inspecting the chains of thought on their scratchpad (
          <span className="term-tip" tabIndex={0} aria-describedby="tip-thinking-tokens">
            thinking tokens
            <span id="tip-thinking-tokens" role="tooltip" className="term-tip__bubble">
              The scratchpad a reasoning model writes to itself before it gives its answer. It uses it to work through the problem step by step, try an approach, notice a mistake and go back. The scratchpad isn&apos;t part of the final answer, but the model still has to generate every token on it, so more thinking means a slower and costlier reply.
            </span>
          </span>
          ). With the right sort of incentives, the models could learn almost anything. &quot;<mark className="highlight-yellow">You just tell the models to think a certain way, and they do it, and then you reinforce that.</mark>&quot;
        </p>
        <p style={p}>
          In R1-Zero&apos;s case the &quot;telling&quot; was only a prompt to think first; the checking habit came from the reward.
        </p>
        <p style={p}>
          There&apos;s no answer key for a good explanation, though. So the answers you get from a chat model today are clear, kind and roughly right because thousands of people once ranked answers like them. The model never learned what makes an answer good. It learned what we prefer.
        </p>
      </section>

      <section className="article-panel">
        <h2>References</h2>
        <ul className="bullet-list" style={p}>
          <li>
            <a href="https://openai.com/index/instruction-following/" target="_blank" rel="noreferrer">
              Aligning language models to follow instructions (OpenAI)
            </a>
          </li>
          <li>
            <a href="https://arxiv.org/abs/2203.02155" target="_blank" rel="noreferrer">
              Training language models to follow instructions with human feedback (Ouyang et al., OpenAI, 2022)
            </a>
          </li>
          <li>
            <a href="https://arxiv.org/abs/2201.11903" target="_blank" rel="noreferrer">
              Chain-of-Thought Prompting Elicits Reasoning in Large Language Models (Wei et al., Google, 2022)
            </a>
          </li>
          <li>
            <a href="https://openai.com/index/learning-to-reason-with-llms/" target="_blank" rel="noreferrer">
              Learning to reason with LLMs (OpenAI)
            </a>
          </li>
          <li>
            <a href="https://arxiv.org/abs/2501.12948" target="_blank" rel="noreferrer">
              DeepSeek-R1: Incentivizing Reasoning Capability in LLMs via Reinforcement Learning (DeepSeek-AI, 2025)
            </a>
          </li>
          <li>
            <a href="https://arxiv.org/abs/2503.20783" target="_blank" rel="noreferrer">
              Understanding R1-Zero-Like Training: A Critical Perspective (Liu et al., 2025)
            </a>
          </li>
        </ul>
      </section>
    </>
  );
}
