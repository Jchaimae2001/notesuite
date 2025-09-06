import React, { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import ReactMarkdown from 'react-markdown';
import { ArrowLeft, Edit, Share2, Calendar, Tag as TagIcon, Lock, Users, Globe } from 'lucide-react';
import { useNotes } from '../context/NotesContext';
import ShareModal from '../components/ShareModal';

const NoteViewer: React.FC = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { state } = useNotes();
  const [showShareModal, setShowShareModal] = useState(false);

  const noteId = Number(id);

  const note = state.notes.find(n => n.id === noteId);

  if (!note) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50 flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">Note not found</h2>
          <button
            onClick={() => navigate('/')}
            className="text-blue-600 hover:text-blue-700 transition-colors"
          >
            ← Back to Dashboard
          </button>
        </div>
      </div>
    );
  }

  const getVisibilityIcon = () => {
    switch (note.visibility) {
      case 'PRIVATE':
        return <Lock className="w-5 h-5 text-gray-500" />;
      case 'SHARED':
        return <Users className="w-5 h-5 text-blue-500" />;
      case 'PUBLIC':
        return <Globe className="w-5 h-5 text-green-500" />;
    }
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <button
            onClick={() => navigate('/')}
            className="flex items-center space-x-2 text-gray-600 hover:text-gray-900 transition-colors"
          >
            <ArrowLeft className="w-5 h-5" />
            <span>Back to Notes</span>
          </button>

          <div className="flex items-center space-x-3">
            <button
              onClick={() => setShowShareModal(true)}
              className="flex items-center space-x-2 px-4 py-2 text-blue-600 hover:text-blue-700 hover:bg-blue-50 rounded-lg transition-all"
            >
              <Share2 className="w-4 h-4" />
              <span>Share</span>
            </button>
            <button
              onClick={() => navigate(`/editor/${note.id}`)}
              className="flex items-center space-x-2 px-6 py-2 bg-gradient-to-r from-blue-500 to-purple-600 text-white rounded-lg hover:from-blue-600 hover:to-purple-700 transition-all transform hover:scale-105"
            >
              <Edit className="w-4 h-4" />
              <span>Edit</span>
            </button>
          </div>
        </div>

        {/* Note Content */}
        <div className="bg-white rounded-xl shadow-sm overflow-hidden">
          {/* Note Header */}
          <div className="p-8 border-b border-gray-200">
            <h1 className="text-3xl font-bold text-gray-900 mb-4">{note.title}</h1>
            
            <div className="flex items-center justify-between text-sm text-gray-600">
              <div className="flex items-center space-x-6">
                <div className="flex items-center space-x-2">
                  {getVisibilityIcon()}
                  <span className="capitalize">{note.visibility.toLowerCase()}</span>
                </div>
                <div className="flex items-center space-x-2">
                  <Calendar className="w-4 h-4" />
                  <span>Updated {formatDate(note.updatedAt)}</span>
                </div>
              </div>

              {note.tags && note.tags.length > 0 && (
                <div className="flex items-center space-x-2">
                  <TagIcon className="w-4 h-4" />
                  <div className="flex flex-wrap gap-1">
                    {note.tags.map(tag => (
                      <span
                        key={tag.id}
                        className="px-3 py-1 bg-blue-100 text-blue-700 text-sm rounded-full"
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
          {(note.shares?.length || note.publicLink) && (
            <div className="p-6 bg-gray-50 border-t border-gray-200">
              <div className="space-y-3">
                {note.shares && note.shares.length > 0 && (
                  <div>
                    <h4 className="text-sm font-medium text-gray-700 mb-2">Shared with:</h4>
                    <div className="flex flex-wrap gap-2">
                      {note.shares.map(share => (
                        <span
                          key={share.id}
                          className="px-3 py-1 bg-blue-100 text-blue-700 text-sm rounded-full"
                        >
                          {share.sharedWithUserId}
                        </span>
                      ))}
                    </div>
                  </div>
                )}
                
                {note.publicLink && (
                  <div>
                    <h4 className="text-sm font-medium text-gray-700 mb-2">Public link active</h4>
                    <p className="text-sm text-gray-600">
                      Expires: {formatDate(note.publicLink.expires_at!)}
                    </p>
                  </div>
                )}
              </div>
            </div>
          )}
        </div>

        {/* Share Modal */}
        <ShareModal
          note={note}
          isOpen={showShareModal}
          onClose={() => setShowShareModal(false)}
        />
      </div>
    </div>
  );
};

export default NoteViewer;