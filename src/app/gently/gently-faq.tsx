import styles from './gently-faq.module.css';

const questions = [
  {
    question: 'How does Gently know when to reach out?',
    answer: 'Gently looks for public announcements like a product launch, a funding round or a new office. You can check the source and decide whether the news gives you a good reason to write.',
  },
  {
    question: 'Can I review the letter before it goes out?',
    answer: 'Yes. You approve the recipient and the message before Gently prepares, seals and mails the letter.',
  },
  {
    question: 'Who receives the gift?',
    answer: 'Your prospect can choose a founder to support. The gift goes directly to that founder once they accept. Your prospect can book a meeting without choosing a gift.',
  },
  {
    question: 'What happens if no one chooses a founder?',
    answer: 'Gently reserves your gift budget when the letter goes out. You’re only charged for the gift when a founder is chosen. After 30 days, Gently releases any unused budget.',
  },
  {
    question: 'How do I plan my first campaign?',
    answer: 'Start with your company website and industry. Describe who you want to reach, then choose a destination country and how many letters you’d like to send. Submitting the plan won’t send any letters.',
  },
];

export default function GentlyFaq() {
  return (
    <section id="gently-faq" className={styles.faq} aria-labelledby="faq-title">
      <div className={styles.layout}>
        <div>
          <span className={styles.label}>FAQ</span>
          <h2 id="faq-title">Before you send<br /><span>your first letter.</span></h2>
        </div>
        <div className={styles.questions}>
          {questions.map(({ question, answer }, index) => (
            <details key={question} name="gently-faq" open={index === 0}>
              <summary>{question}<span aria-hidden="true" /></summary>
              <p>{answer}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
