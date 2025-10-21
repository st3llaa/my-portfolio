export default function ResumePage(): JSX.Element {
  return (
    <section className="max-w-2xl mx-auto">
      <h2 className="text-3xl font-bold mb-4">Resume</h2>
      <p>
        Download my resume:{' '}
        <a href="/StellaAstbury_Resume.pdf" className="text-blue-500 hover:underline" target="_blank" rel="noopener noreferrer">
          PDF
        </a>
      </p>
    </section>
  );
}
