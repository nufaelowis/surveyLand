interface Props {
  name: string;
  email: string;
  submittedAt: string;
}

export default function ExportTableRow({ name, email, submittedAt }: Props) {
  return (
    <tr>
      <td>{name}</td>
      <td>{email}</td>
      <td>{submittedAt}</td>
    </tr>
  );
}
