export default function PageFooter({ note }) {
  return (
    <footer className="page-footer">
      <span>© {new Date().getFullYear()} Mimu Laundry</span>
      <span>{note}</span>
    </footer>
  );
}
