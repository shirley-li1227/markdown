import ReactMarkdown from 'react-markdown';
import { Prism as SyntaxHighlighter } from 'react-syntax-highlighter';
import { oneDark } from 'react-syntax-highlighter/dist/esm/styles/prism';
import type { Note } from '../types';

interface MarkdownPreviewProps {
  note: Note;
}

const MarkdownPreview: React.FC<MarkdownPreviewProps> = ({ note }) => {
  return (
    <div className="preview-content">
      <div className="markdown-body">
        <ReactMarkdown
          components={{
            code({ inline, className, children, ...props }: any) {
              const match = /language-(\w+)/.exec(className || '');
              return !inline && match ? (
                <SyntaxHighlighter
                  style={oneDark as any}
                  language={match[1]}
                  PreTag="div"
                  {...props}
                >
                  {String(children).replace(/\n$/, '')}
                </SyntaxHighlighter>
              ) : (
                <code className={className} {...props}>
                  {children}
                </code>
              );
            },
          }}
        >
          {note.content}
        </ReactMarkdown>
      </div>
    </div>
  );
};

export default MarkdownPreview;
