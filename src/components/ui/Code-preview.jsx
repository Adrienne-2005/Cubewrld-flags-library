import { useState } from 'react';
import { Tabs } from 'radix-ui';
import CopyCode from './Copy-code';
import CodeHighlight from './Code-highlight.jsx';

const formats = [
  { value: 'html', label: 'HTML' },
  { value: 'jsx', label: 'JSX' }
];

export default function CodePreview({ html = '', jsx = '' }) {
  const [format, setFormat] = useState('html');
  const snippets = { html, jsx };
  const activeCode = snippets[format];

  return (
    <section className="min-w-0 space-y-3">
      <h3 className="font-semibold text-slate-800">Usage</h3>

      <Tabs.Root value={format} onValueChange={setFormat}>
        <div className="overflow-hidden rounded-xl border border-base-300">
          <div className="flex flex-wrap items-center justify-between gap-2 bg-base-200 p-2">
            <Tabs.List
              aria-label="Code format"
              className="inline-flex gap-1 rounded-lg bg-white p-1"
            >
              {formats.map(function (option) {
                return (
                  <Tabs.Trigger key={option.value} value={option.value}
                    className="btn min-h-0 h-8 border-0 bg-transparent px-4 text-xs shadow-none data-[state=active]:bg-slate-800 data-[state=active]:text-white data-[state=active]:hover:bg-slate-800"
                  >
                    {option.label}
                  </Tabs.Trigger>
                );
              })}
            </Tabs.List>

            {activeCode && (
              <CopyCode key={`${format}:${activeCode}`} code={activeCode} />
            )}
          </div>

          {formats.map(function (option) {
            return (
              <Tabs.Content key={option.value} value={option.value}>
                <pre className="max-w-full whitespace-pre-wrap wrap-anywhere rounded-b-xl bg-[#1e1e1e] p-4 text-xs leading-relaxed sm:text-sm">
                  <CodeHighlight code={snippets[option.value] || 'No code available.'} />
                </pre>
              </Tabs.Content>
            );
          })}
        </div>
      </Tabs.Root>
    </section>
  );
}