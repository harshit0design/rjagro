'use client'
import React, { useEffect, useState } from 'react';
import { BookOpen, Loader2, XCircle } from 'lucide-react';

const LearningModule: React.FC = () => {
    const [content, setContent] = useState<string | null>(null);
    const [error, setError] = useState<string | null>(null);

    useEffect(() => {
        let cancelled = false;

        fetch('/learning.txt')
            .then((res) => {
                if (!res.ok) {
                    throw new Error(`Could not load learning notes (${res.status}).`);
                }
                return res.text();
            })
            .then((text) => {
                if (!cancelled) setContent(text);
            })
            .catch((err: unknown) => {
                if (!cancelled) {
                    setError(err instanceof Error ? err.message : 'Unknown error.');
                }
            });

        return () => {
            cancelled = true;
        };
    }, []);

    return (
        <div className="rounded-xl border border-gray-200 bg-white p-6 shadow-sm">
            <div className="mb-4 flex items-center gap-3">
                <div className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-lg bg-green-100 text-green-700">
                    <BookOpen className="h-5 w-5" strokeWidth={2} />
                </div>
                <h2 className="text-lg font-semibold text-gray-900">Learning</h2>
            </div>

            {error ? (
                <div className="flex items-start gap-3 rounded-lg border border-red-200 bg-red-50 p-4 text-sm text-red-700">
                    <XCircle className="mt-0.5 h-5 w-5 flex-shrink-0" />
                    <p>{error}</p>
                </div>
            ) : content === null ? (
                <div className="flex items-center gap-3 text-sm text-gray-500">
                    <Loader2 className="h-4 w-4 animate-spin" />
                    <span>Loading…</span>
                </div>
            ) : (
                <p className="whitespace-pre-wrap text-base leading-relaxed text-gray-700">
                    {content}
                </p>
            )}
        </div>
    );
};

export default LearningModule;
