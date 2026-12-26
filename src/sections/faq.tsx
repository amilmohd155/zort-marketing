import { Reveal } from "@/components/reveal";
import { RefreshDetails } from "@/components/refresh-details";

const questions = [
  {
    question: "Do I need an account?",
    answer: "No sign-up is required. Open the app and scan.",
  },
  {
    question: "Which slips can it read?",
    answer: "Printed slips and digital ones.",
  },
  {
    question: "Can I place bets in Zort?",
    answer: "No. Zort logs and analyses bets you have placed elsewhere.",
  },
  {
    question: "Who can use it?",
    answer: "You must be 18 or over.",
  },
  {
    question: "Do you sell my data?",
    answer: "No. We do not sell or lease personal data to third parties.",
  },
];

export const Faq = () => {
  return (
    <section id="faq" className="pt-10 pb-30">
      <div className="wrap grid items-start gap-14 min-[900px]:grid-cols-2">
        <Reveal>
          <h2 className="section-title">Questions, answered</h2>
        </Reveal>
        <div className="border-t">
          {questions.map(({ question, answer }) => (
            <Reveal key={question} direction="right">
              <RefreshDetails className="group border-b">
                <summary className="after:text-primary flex min-h-11 cursor-pointer list-none justify-between gap-4 py-5.5 text-lg font-medium transition-[scale] duration-150 after:text-2xl after:leading-none after:content-['+'] group-open:after:content-['−'] active:scale-96 motion-reduce:transition-none motion-reduce:active:scale-100 motion-reduce:active:opacity-80 [&::-webkit-details-marker]:hidden">
                  {question}
                </summary>
                <p className="text-muted-foreground group-open:animate-pop pb-5.5 leading-relaxed motion-reduce:animate-none">
                  {answer}
                </p>
              </RefreshDetails>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
};
