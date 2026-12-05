import { parseFiledLines } from "@/lib/lines";

export function SpineTable({
  rows,
}: {
  rows: { id?: string; title: string; author: string; tag: string; href?: string }[];
}) {
  if (rows.length === 0) {
    return <p className="empty">No spines are stored yet. An admin can add a title, an author, and one tag word.</p>;
  }
  return (
    <div className="table-wrap">
      <table className="table">
        <thead>
          <tr>
            <th>Title</th>
            <th>Author</th>
            <th>Tag</th>
          </tr>
        </thead>
        <tbody>
          {rows.map((row) => (
            <tr key={row.id || `${row.tag}-${row.title}`}>
              <td>{row.href ? <a href={row.href}>{row.title}</a> : row.title}</td>
              <td>{row.author}</td>
              <td><span className="tag">{row.tag}</span></td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export function FiledList({ json }: { json: string }) {
  const lines = parseFiledLines(json);
  if (lines.length === 0) {
    return <p className="empty">SHELF filed no titles for this exact tag.</p>;
  }
  return (
    <ol className="filed">
      {lines.map((line, index) => (
        <li key={`${line.title}-${line.author}-${index}`}>
          <strong>{line.title}</strong>
          <span className="muted"> {line.author}</span>
        </li>
      ))}
    </ol>
  );
}
