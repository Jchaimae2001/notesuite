import React from 'react';
import { useParams } from 'react-router-dom';
import ReactMarkdown from 'react-markdown';
import { Calendar, Tag as TagIcon, Globe, ExternalLink } from 'lucide-react';
import { useNotes } from '../context/NotesContext';

const PublicNote: React.FC = () => {
  const { token } = useParams();
  const { state } = useNotes();

  // Find note by public link token
  const note = state.notes.find(n => n.publicLink?.url_token === token);

  if (!note || !note.publicLink) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50 flex items-center justify-center">
        <div className="text-center max-w-md">
          <div className="bg-gray-100 rounded-full p-6 w-24 h-24 mx-auto mb-6 flex items-center justify-center">
            <Globe className="w-12 h-12 text-gray-400" />
          </div>
          <h2 className="text-2xl font-bold text-gray-900 mb-4">Note not found</h2>
          <p className="text-gray-600 mb-6">
            This note may have been deleted, made private, or the link may have expired.
          </p>
          <a
            href="/"
            className="inline-flex items-center space-x-2 px-6 py-3 bg-gradient-to-r from-blue-500 to-purple-600 text-white rounded-lg hover:from-blue-600 hover:to-purple-700 transition-all"
          >
            <ExternalLink className="w-4 h-4" />
            <span>Create Your Own Notes</span>
          </a>
        </div>
      </div>
    );
  }

  // Check if link has expired
  const isExpired = note.publicLink.expires_at && new Date(note.publicLink.expires_at) < new Date();

  if (isExpired) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50 flex items-center justify-center">
        <div className="text-center max-w-md">
          <div className="bg-red-100 rounded-full p-6 w-24 h-24 mx-auto mb-6 flex items-center justify-center">
            <Globe className="w-12 h-12 text-red-400" />
          </div>
          <h2 className="text-2xl font-bold text-gray-900 mb-4">Link Expired</h2>
          <p className="text-gray-600 mb-6">
            This public link has expired and is no longer accessible.
          </p>
          <a
            href="/"
            className="inline-flex items-center space-x-2 px-6 py-3 bg-gradient-to-r from-blue-500 to-purple-600 text-white rounded-lg hover:from-blue-600 hover:to-purple-700 transition-all"
          >
            <ExternalLink className="w-4 h-4" />
            <span>Create Your Own Notes</span>
          </a>
        </div>
      </div>
    );
  }

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50">
      {/* Public Note Header */}
      <div className="bg-white/90 backdrop-blur-md border-b border-gray-200">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <div className="p-2 bg-gradient-to-br from-green-500 to-emerald-600 rounded-lg">
                <Globe className="w-5 h-5 text-white" />
              </div>
              <div>
                <span className="text-sm font-medium text-green-700">Public Note</span>
                <p className="text-xs text-gray-500">Shared via public link</p>
              </div>
            </div>
            <a
              href="/"
              className="flex items-center space-x-2 px-4 py-2 text-gray-600 hover:text-gray-900 hover:bg-gray-100 rounded-lg transition-all"
            >
              <ExternalLink className="w-4 h-4" />
              <span>Create Your Own</span>
            </a>
          </div>
        </div>
      </div>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Note Content */}
        <div className="bg-white rounded-xl shadow-lg overflow-hidden">
          {/* Note Header */}
          <div className="p-8 border-b border-gray-200 bg-gradient-to-r from-green-50 to-emerald-50">
            <h1 className="text-3xl font-bold text-gray-900 mb-4">{note.title}</h1>
            
            <div className="flex items-center justify-between text-sm text-gray-600">
              <div className="flex items-center space-x-6">
                <div className="flex items-center space-x-2">
                  <Globe className="w-4 h-4 text-green-500" />
                  <span>Public Note</span>
                </div>
                <div className="flex items-center space-x-2">
                  <Calendar className="w-4 h-4" />
                  <span>Published {formatDate(note.createdAt)}</span>
                </div>
              </div>

              {note.tags && note.tags.length > 0 && (
                <div className="flex items-center space-x-2">
                  <TagIcon className="w-4 h-4" />
                  <div className="flex flex-wrap gap-1">
                    {note.tags.map(tag => (
                      <span
                        key={tag.id}
                        className="px-3 py-1 bg-green-100 text-green-700 text-sm rounded-full"
                      >
                        {tag.label}
                      </span>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* Note Body */}
          <div className="p-8">
            <div className="prose prose-lg max-w-none">
              <ReactMarkdown>{note.contentMd}</ReactMarkdown>
            </div>
          </div>

          {/* Note Footer */}
          <div className="p-6 bg-gray-50 border-t border-gray-200">
            <div className="flex items-center justify-between">
              <p className="text-sm text-gray-600">
                This note was shared publicly and will expire on{' '}
                <span className="font-medium">
                  {formatDate(note.publicLink.expires_at!)}
                </span>
              </p>
              <a
                href="/"
                className="text-sm text-blue-600 hover:text-blue-700 font-medium transition-colors"
              >
                Create your own notes →
              </a>
            </div>
          </div>
        </div>

        {/* Call to Action */}
        <div className="mt-8 text-center">
          <div className="bg-gradient-to-r from-blue-500 to-purple-600 rounded-xl p-8 text-white">
            <h3 className="text-xl font-bold mb-2">Like what you see?</h3>
            <p className="text-blue-100 mb-6">
              Create your own notes, organize your thoughts, and share with others.
            </p>
            <a
              href="/"
              className="inline-flex items-center space-x-2 px-6 py-3 bg-white text-blue-600 rounded-lg hover:bg-blue-50 transition-all font-medium"
            >
              <ExternalLink className="w-4 h-4" />
              <span>Get Started</span>
            </a>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PublicNote;