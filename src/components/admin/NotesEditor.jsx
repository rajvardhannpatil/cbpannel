import Textarea from '../ui/Textarea';

const NotesEditor = ({ value, onChange, label = 'Notes', required = true }) => {
  return (
    <div>
      <Textarea
        label={label}
        value={value}
        onChange={onChange}
        placeholder="Enter lesson notes here. You can use markdown-style formatting..."
        rows={12}
        required={required}
        className="font-mono text-sm"
      />
      <p className="mt-2 text-xs text-gray-500">
        This is a notes-first course. Write comprehensive notes for students to learn from.
      </p>
    </div>
  );
};

export default NotesEditor;

