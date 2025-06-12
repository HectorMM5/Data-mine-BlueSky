interface ChangeFeedButtonProps {
  label: string;
}

function ChangeFeedButton({ label }: ChangeFeedButtonProps) {
  return (
    <button className="post-button">
      {label}
    </button>
  );
}

export default ChangeFeedButton;