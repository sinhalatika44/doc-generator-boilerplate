'use client';

import { ReactNode } from 'react';

interface JSONContentProps {
  data: Record<string, any>;
}

function renderValue(value: any, depth: number = 0): ReactNode {
  if (value === null) {
    return <span className="text-text-tertiary">null</span>;
  }

  if (typeof value === 'string') {
    return <span className="text-primary">"{value}"</span>;
  }

  if (typeof value === 'number' || typeof value === 'boolean') {
    return <span className="text-primary">{String(value)}</span>;
  }

  if (Array.isArray(value)) {
    return (
      <div className="ml-4">
        <span className="text-text-secondary">[</span>
        <div className="ml-4 space-y-1">
          {value.map((item, index) => (
            <div key={index}>
              {renderValue(item, depth + 1)}
              {index < value.length - 1 && (
                <span className="text-text-secondary">,</span>
              )}
            </div>
          ))}
        </div>
        <span className="text-text-secondary">]</span>
      </div>
    );
  }

  if (typeof value === 'object') {
    const keys = Object.keys(value);
    return (
      <div className="ml-4">
        <span className="text-text-secondary">{'{'}</span>
        <div className="ml-4 space-y-1">
          {keys.map((key, index) => (
            <div key={key}>
              <span className="text-text-primary">"{key}"</span>
              <span className="text-text-secondary">: </span>
              {renderValue(value[key], depth + 1)}
              {index < keys.length - 1 && (
                <span className="text-text-secondary">,</span>
              )}
            </div>
          ))}
        </div>
        <span className="text-text-secondary">{'}'}</span>
      </div>
    );
  }

  return <span>{String(value)}</span>;
}

export default function JSONContent({ data }: JSONContentProps) {
  return (
    <div className="flex gap-8">
      <article className="flex-1 prose prose-invert max-w-none">
        <h1 className="text-4xl font-bold text-text-primary mb-4">
          {data.title || 'Content'}
        </h1>
        {data.description && (
          <p className="text-xl text-text-secondary mb-8">{data.description}</p>
        )}
        <div className="bg-background-tertiary rounded-lg p-6 overflow-x-auto border border-border">
          <pre className="text-sm font-mono">
            <code className="text-text-primary">{JSON.stringify(data, null, 2)}</code>
          </pre>
        </div>
        {data.endpoints && (
          <div className="mt-8">
            <h2 className="text-2xl font-bold text-text-primary mb-4">API Endpoints</h2>
            <div className="space-y-6">
              {data.endpoints.map((endpoint: any, index: number) => (
                <div key={index} className="bg-background-secondary rounded-lg p-6 border border-border">
                  <div className="flex items-center gap-3 mb-3">
                    <span className={`px-3 py-1 rounded text-sm font-medium ${
                      endpoint.method === 'GET' ? 'bg-blue-500/20 text-blue-400' :
                      endpoint.method === 'POST' ? 'bg-green-500/20 text-green-400' :
                      endpoint.method === 'PUT' ? 'bg-yellow-500/20 text-yellow-400' :
                      endpoint.method === 'DELETE' ? 'bg-red-500/20 text-red-400' :
                      'bg-gray-500/20 text-gray-400'
                    }`}>
                      {endpoint.method}
                    </span>
                    <code className="text-primary">{endpoint.path}</code>
                  </div>
                  {endpoint.description && (
                    <p className="text-text-secondary mb-4">{endpoint.description}</p>
                  )}
                  {endpoint.parameters && (
                    <div className="mb-4">
                      <h4 className="text-sm font-semibold text-text-primary mb-2">Parameters</h4>
                      <ul className="list-disc list-inside space-y-1 text-text-secondary text-sm">
                        {endpoint.parameters.map((param: any, pIndex: number) => (
                          <li key={pIndex}>
                            <code className="text-primary">{param.name}</code>
                            {' '}({param.type}){param.required && ' - Required'}
                            {param.description && `: ${param.description}`}
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        )}
      </article>
    </div>
  );
}

