function getTokenColor(token) {
  if (token.startsWith('"') || token.startsWith("'")) { return 'text-orange-300'; }
  if (token === 'flag') { return 'text-sky-500'; }
  if (token === 'className' || token === 'class') { return 'text-sky-300'; }
  if (['<', '</', '>', '/>'].includes(token)) { return 'text-neutral-400'; }

  return 'text-[#d4d4d4]';
}

export default function CodeHighlight({ code }) {
  const tokens = code.split(/("[^"]*"|'[^']*'|<\/?|\/?>|\bclassName\b|\bclass\b|\bflag\b|=)/g);

  return (
    <code>
      {tokens.map(function (token, index) {
        return (
          <span key={index} className={getTokenColor(token)}>
            {token}
          </span>
        );
      })}
    </code>
  );
}