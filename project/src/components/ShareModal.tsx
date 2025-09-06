import React, { useState } from 'react';
import { X, Mail, Copy, Globe, UserPlus, ExternalLink } from 'lucide-react';
import { Note, PublicLink, Share } from '../types';
import { useNotes } from '../context/NotesContext';
import axios from 'axios';

interface ShareModalProps {
  note: Note;
  isOpen: boolean;
  onClose: () => void;
}

const ShareModal: React.FC<ShareModalProps> = ({ note, isOpen, onClose }) => {
  const { dispatch } = useNotes();
  const [shareEmail, setShareEmail] = useState('');
  const [publicLinkExpiry, setPublicLinkExpiry] = useState('30');
  const [copied, setCopied] = useState(false);

  if (!isOpen) return null;

  const handleShareWithUser = async () => {
    if (!shareEmail.trim()) return;

    try {
      const res = await axios.post<Share>(
        `http://localhost:8080/api/notes/${note.id}/shares`,
        null, // no body, backend takes query params
        { params: { email: shareEmail, permission: 'READ' } }
      );

      const newShare: Share = res.data; // ✅ TS now knows this is a Share


      dispatch({
        type: 'ADD_SHARE',
        payload: { noteId: note.id, share: newShare },
      });

      setShareEmail('');
    } catch (err) {
      console.error('Error sharing note:', err);
      alert('Failed to share note');
    }
  };

  const copyPublicLink = () => {
    if (note.publicLink) {
      const publicUrl = `${window.location.origin}/p/${note.publicLink.url_token}`;
      navigator.clipboard.writeText(publicUrl);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  const openPublicLink = () => {
    if (note.publicLink) {
      const publicUrl = `${window.location.origin}/p/${note.publicLink.url_token}`;
      window.open(publicUrl, '_blank');
    }
  };

  const handleCreatePublicLink = async () => {
    try {
      const res = await axios.post<PublicLink>(
        `http://localhost:8080/api/notes/${note.id}/public-link`,
        null,
        { params: { expiryDays: Number(publicLinkExpiry) } }
      );

      dispatch({
        type: "ADD_PUBLIC_LINK",
        payload: { noteId: note.id, publicLink: res.data },
      });
    } catch (err) {
      console.error("Failed to create public link", err);
      alert("Failed to create public link");
    }
  };

  const handleRevokePublicLink = async () => {
    try {
      await axios.delete(`http://localhost:8080/api/notes/${note.id}/public-link`);
      
      dispatch({
        type: "REMOVE_PUBLIC_LINK",
        payload: note.id,
      });
    } catch (err) {
      console.error("Failed to revoke public link", err);
      alert("Failed to revoke public link");
    }
  };


  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-xl max-w-md w-full max-h-[90vh] overflow-y-auto">
        <div className="flex items-center justify-between p-6 border-b">
          <h2 className="text-xl font-semibold text-gray-900">Share Note</h2>
          <button
            onClick={onClose}
            className="text-gray-400 hover:text-gray-600 transition-colors"
          >
            <X className="w-6 h-6" />
          </button>
        </div>

        <div className="p-6 space-y-6">
          {/* Share with User */}
          <div className="space-y-3">
            <div className="flex items-center space-x-2">
              <UserPlus className="w-5 h-5 text-blue-500" />
              <h3 className="text-lg font-medium text-gray-900">Share with User</h3>
            </div>
            <div className="flex space-x-2">
              <input
                type="email"
                placeholder="Enter email address..."
                value={shareEmail}
                onChange={(e) => setShareEmail(e.target.value)}
                className="flex-1 px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
              />
              <button
                onClick={handleShareWithUser}
                disabled={!shareEmail.trim()}
                className="px-4 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 disabled:bg-gray-300 disabled:cursor-not-allowed transition-colors"
              >
                <Mail className="w-4 h-4" />
              </button>
            </div>
            {note.shares && note.shares.length > 0 && (
              <div className="mt-3">
                <p className="text-sm font-medium text-gray-700 mb-2">Shared with:</p>
                {note.shares.map((share) => (
                  <div
                    key={share.id}
                    className="flex items-center justify-between py-2 px-3 bg-blue-50 rounded-lg"
                  >
                    {/* FIX: use sharedWithUserId */}
                    <span className="text-sm text-blue-700">{share.sharedWithUserId}</span>
                    <span className="text-xs text-blue-600 uppercase">{share.permission}</span>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Public Link */}
          <div className="space-y-3">
            <div className="flex items-center space-x-2">
              <Globe className="w-5 h-5 text-green-500" />
              <h3 className="text-lg font-medium text-gray-900">Public Link</h3>
            </div>

            {!note.publicLink ? (
              <div className="space-y-3">
                <button
                  onClick={handleCreatePublicLink}
                  className="w-full px-4 py-2 bg-green-500 text-white rounded-lg hover:bg-green-600 transition-colors"
                >
                  Create Public Link
                </button>
              </div>
            ) : (
              <div className="space-y-3">
                <div className="p-3 bg-green-50 border border-green-200 rounded-lg">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-sm font-medium text-green-800">Public link active</span>
                    
                  </div>
                  <div className="flex items-center space-x-2">
                    <code className="flex-1 px-2 py-1 bg-white text-sm text-gray-800 rounded border">
                      /p/{note.publicLink.url_token}
                    </code>
                    <button
                      onClick={copyPublicLink}
                      className={`px-3 py-1 rounded text-sm transition-colors ${
                        copied ? 'bg-green-100 text-green-700' : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                      }`}
                    >
                      {copied ? 'Copied!' : <Copy className="w-4 h-4" />}
                    </button>
                    <button
                      onClick={openPublicLink}
                      className="px-3 py-1 bg-blue-100 text-blue-700 rounded text-sm hover:bg-blue-200 transition-colors"
                    >
                      <ExternalLink className="w-4 h-4" />
                    </button>
                  </div>
                </div>
                <button
                  onClick={handleRevokePublicLink}
                  className="w-full px-4 py-2 bg-red-500 text-white rounded-lg hover:bg-red-600 transition-colors"
                >
                  Revoke Public Link
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default ShareModal;