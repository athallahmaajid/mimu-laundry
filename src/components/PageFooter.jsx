export default function PageFooter({ note }) {
  return (
    <footer className="page-footer">
      <span>© {new Date().getFullYear()} Bersih Studio</span>
      <span>{note}</span>
    </footer>
  );
}
