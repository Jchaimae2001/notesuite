import React from 'react';
import { Link } from 'react-router-dom';
import { Share2, Globe, Lock, Users, Calendar, Tag as TagIcon, Eye } from 'lucide-react';
import { Note } from '../types';

interface NoteCardProps {
  note: Note;
}

const NoteCard: React.FC<NoteCardProps> = ({ note }) => {
  const getVisibilityIcon = () => {
    switch (note.visibility) {
      case 'PRIVATE':
        return <Lock className="w-4 h-4 text-gray-500" />;
      case 'SHARED':
        return <Users className="w-4 h-4 text-blue-500" />;
      case 'PUBLIC':
        return <Globe className="w-4 h-4 text-green-500" />;
    }
  };

  const getVisibilityColor = () => {
    switch (note.visibility) {
      case 'PRIVATE':
        return 'border-l-gray-400';
      case 'SHARED':
        return 'border-l-blue-400';
      case 'PUBLIC':
        return 'border-l-green-400';
    }
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric'
    });
  };

  return (
    <div className={`bg-white rounded-xl shadow-sm hover:shadow-lg transition-all duration-200 border-l-4 ${getVisibilityColor()} transform hover:scale-[1.02]`}>
      <div className="p-6">
        <div className="flex items-start justify-between mb-3">
          <Link to={`/note/${note.id}`} className="flex-1">
            <h3 className="text-lg font-semibold text-gray-900 hover:text-blue-600 transition-colors line-clamp-2">
              {note.title}
            </h3>
          </Link>
          <div className="flex items-center space-x-2 ml-4">
            {getVisibilityIcon()}
            <Link
              to={`/editor/${note.id}`}
              className="p-2 text-gray-400 hover:text-blue-500 hover:bg-blue-50 rounded-lg transition-all"
              title="Edit note"
            >
              <Eye className="w-4 h-4" />
            </Link>
          </div>
        </div>

        <div className="text-gray-600 mb-4 line-clamp-3">
          {note.contentMd.replace(/[#*`]/g, '').substring(0, 150)}...
        </div>

        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-4 text-sm text-gray-500">
            <div className="flex items-center space-x-1">
              <Calendar className="w-4 h-4" />
              <span>{formatDate(note.updatedAt)}</span>
            </div>
            {note.visibility === 'SHARED' && note.shares && (
              <div className="flex items-center space-x-1">
                <Share2 className="w-4 h-4" />
                <span>{note.shares.length} shared</span>
              </div>
            )}
          </div>

          {note.tags && note.tags.length > 0 && (
            <div className="flex items-center space-x-1">
              <TagIcon className="w-4 h-4 text-gray-400" />
              <div className="flex flex-wrap gap-1">
                {note.tags.slice(0, 2).map(tag => (
                  <span
                    key={tag.id}
                    className="px-2 py-1 bg-blue-100 text-blue-700 text-xs rounded-full"
                  >
                    {tag.label}
                  </span>
                ))}
                {note.tags.length > 2 && (
                  <span className="px-2 py-1 bg-gray-100 text-gray-500 text-xs rounded-full">
                    +{note.tags.length - 2}
                  </span>
                )}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default NoteCard;