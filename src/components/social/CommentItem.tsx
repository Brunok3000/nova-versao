import React, { useState } from 'react';
import { Comment } from '../../types';
import { ThumbsUp, ThumbsDown } from 'lucide-react';
import { cn } from '../../lib/utils';
import { useSocial } from '../../context/SocialContext';
import { Link } from 'react-router-dom';

interface CommentItemProps {
  comment: Comment;
  postId: string;
  depth?: number;
}

export default function CommentItem({ comment, postId, depth = 0 }: CommentItemProps) {
  const { toggleLikeComment, toggleDislikeComment, addComment } = useSocial();
  const [isReplying, setIsReplying] = useState(false);
  const [replyContent, setReplyContent] = useState('');

  const handleReply = () => {
    if (replyContent.trim()) {
      addComment(postId, replyContent, comment.id);
      setReplyContent('');
      setIsReplying(false);
    }
  };

  return (
    <div className={cn("flex gap-3", depth > 0 && "mt-3")}>
      <Link to={`/profile/${comment.user.id}`}>
        <img src={comment.user.avatar} alt={comment.user.name} className="w-8 h-8 rounded-full object-cover" />
      </Link>
      
      <div className="flex-1">
        <div className="bg-zinc-900/80 rounded-2xl p-3 border border-zinc-800 inline-block min-w-[200px]">
          <Link to={`/profile/${comment.user.id}`} className="font-bold text-sm hover:underline">
            {comment.user.name}
          </Link>
          <p className="text-sm text-zinc-300 mt-1">{comment.content}</p>
        </div>

        {/* Actions Bar */}
        <div className="flex items-center gap-4 mt-1 ml-2 text-xs text-zinc-500">
          <span>{comment.timestamp}</span>
          
          {/* Botão Like */}
          <button 
            onClick={() => toggleLikeComment(postId, comment.id)}
            className={cn(
                "flex items-center gap-1 font-bold hover:text-zinc-300 transition-colors", 
                comment.isLiked && "text-primary hover:text-primary/80"
            )}
            title="Gostei"
          >
            <ThumbsUp size={14} className={cn(comment.isLiked && "fill-current")} />
            {comment.likes > 0 && <span>{comment.likes}</span>}
          </button>

          {/* Botão Dislike */}
          <button 
            onClick={() => toggleDislikeComment(postId, comment.id)}
            className={cn(
                "flex items-center gap-1 font-bold hover:text-zinc-300 transition-colors", 
                comment.isDisliked && "text-red-500 hover:text-red-500/80"
            )}
            title="Não gostei"
          >
            <ThumbsDown size={14} className={cn(comment.isDisliked && "fill-current")} />
            {comment.dislikes > 0 && <span>{comment.dislikes}</span>}
          </button>

          <button 
            onClick={() => setIsReplying(!isReplying)}
            className="font-bold hover:underline ml-2"
          >
            Responder
          </button>
        </div>

        {/* Reply Input */}
        {isReplying && (
          <div className="mt-2 flex gap-2 items-center">
             <input 
                type="text" 
                value={replyContent}
                onChange={(e) => setReplyContent(e.target.value)}
                placeholder={`Respondendo a ${comment.user.name}...`}
                className="flex-1 bg-zinc-900 border border-zinc-700 rounded-full px-3 py-1.5 text-sm focus:border-primary outline-none"
                autoFocus
             />
             <button 
                onClick={handleReply}
                className="text-primary font-bold text-xs hover:underline"
             >
                Enviar
             </button>
          </div>
        )}

        {/* Recursive Replies */}
        {comment.replies.length > 0 && (
          <div className="mt-3 pl-2 border-l-2 border-zinc-800">
             {comment.replies.map(reply => (
                <CommentItem key={reply.id} comment={reply} postId={postId} depth={depth + 1} />
             ))}
          </div>
        )}
      </div>
    </div>
  );
}
