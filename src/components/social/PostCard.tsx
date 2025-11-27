import { useState } from 'react';
import { Post } from '@types';
import { ThumbsUp, ThumbsDown, MessageCircle, Share2, MoreHorizontal, Send, Trash2, Flag, Bookmark, Edit2, X, Check } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { useSocial } from '@contexts/SocialContext';
import { cn } from '@lib/utils';
import { Link } from 'react-router-dom';
import CommentItem from './CommentItem';
import { useApp } from '@contexts/AppContext';

export default function PostCard({ post }: { post: Post }) {
    const { toggleLikePost, toggleDislikePost, addComment, deletePost, reportPost, savePost, editPost } = useSocial();
    const { currentUser } = useApp();
    const [showComments, setShowComments] = useState(false);
    const [newComment, setNewComment] = useState('');
    const [isMenuOpen, setIsMenuOpen] = useState(false);

    // Estados de Edição
    const [isEditing, setIsEditing] = useState(false);
    const [editContent, setEditContent] = useState(post.content);

    const isOwner = post.user.id === currentUser.id;

    const handlePostComment = () => {
        if (newComment.trim()) {
            addComment(post.id, newComment);
            setNewComment('');
            setShowComments(true);
        }
    };

    const handleSaveEdit = () => {
        if (editContent.trim()) {
            editPost(post.id, editContent);
            setIsEditing(false);
        }
    };

    const handleCancelEdit = () => {
        setEditContent(post.content);
        setIsEditing(false);
    };

    const countComments = (comments: Comment[]): number => {
        return comments.reduce((acc, curr) => acc + 1 + countComments(curr.replies), 0);
    };
    const totalComments = countComments(post.comments);

    return (
        <motion.article
            layout
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="glass rounded-2xl overflow-visible border border-zinc-800 mb-6 relative"
        >
            <div className="p-4 flex justify-between items-center">
                <div className="flex items-center gap-3">
                    <Link to={`/profile/${post.user.id}`}>
                        <img src={post.user.avatar} alt={post.user.name} className="w-10 h-10 rounded-full object-cover hover:ring-2 ring-primary transition-all" />
                    </Link>
                    <div>
                        <div className="flex items-center gap-1">
                            <Link to={`/profile/${post.user.id}`} className="font-semibold text-sm hover:underline">{post.user.name}</Link>
                            {post.user.isVerified && (
                                <span className="text-blue-400 text-[10px]">✓</span>
                            )}
                        </div>
                        <p className="text-xs text-zinc-500">{post.user.handle} • {post.timestamp}</p>
                    </div>
                </div>

                {/* Menu de Opções (Três Pontinhos) */}
                <div className="relative">
                    <button
                        onClick={() => setIsMenuOpen(!isMenuOpen)}
                        className="text-zinc-500 hover:text-white p-2 rounded-full hover:bg-zinc-800 transition-colors"
                    >
                        <MoreHorizontal size={20} />
                    </button>

                    <AnimatePresence>
                        {isMenuOpen && (
                            <>
                                <div className="fixed inset-0 z-10" onClick={() => setIsMenuOpen(false)} />
                                <motion.div
                                    initial={{ opacity: 0, scale: 0.95, y: -10 }}
                                    animate={{ opacity: 1, scale: 1, y: 0 }}
                                    exit={{ opacity: 0, scale: 0.95, y: -10 }}
                                    className="absolute right-0 top-full mt-2 w-48 bg-[#18181b] border border-zinc-700 rounded-xl shadow-xl z-20 overflow-hidden"
                                >
                                    {isOwner ? (
                                        <>
                                            <button
                                                onClick={() => { setIsEditing(true); setIsMenuOpen(false); }}
                                                className="w-full flex items-center gap-3 px-4 py-3 text-sm text-zinc-300 hover:bg-zinc-800 hover:text-white transition-colors text-left"
                                            >
                                                <Edit2 size={16} /> Editar
                                            </button>
                                            <button
                                                onClick={() => { deletePost(post.id); setIsMenuOpen(false); }}
                                                className="w-full flex items-center gap-3 px-4 py-3 text-sm text-red-400 hover:bg-red-500/10 hover:text-red-300 transition-colors text-left border-t border-zinc-800"
                                            >
                                                <Trash2 size={16} /> Excluir
                                            </button>
                                        </>
                                    ) : (
                                        <>
                                            <button
                                                onClick={() => { savePost(post.id); setIsMenuOpen(false); }}
                                                className="w-full flex items-center gap-3 px-4 py-3 text-sm text-zinc-300 hover:bg-zinc-800 hover:text-white transition-colors text-left"
                                            >
                                                <Bookmark size={16} /> Salvar Publicação
                                            </button>
                                            <button
                                                onClick={() => { reportPost(post.id); setIsMenuOpen(false); }}
                                                className="w-full flex items-center gap-3 px-4 py-3 text-sm text-zinc-300 hover:bg-zinc-800 hover:text-white transition-colors text-left"
                                            >
                                                <Flag size={16} /> Reportar
                                            </button>
                                        </>
                                    )}
                                </motion.div>
                            </>
                        )}
                    </AnimatePresence>
                </div>
            </div>

            <div className="px-4 pb-3">
                {isEditing ? (
                    <div className="space-y-3">
                        <textarea
                            value={editContent}
                            onChange={(e) => setEditContent(e.target.value)}
                            className="w-full bg-zinc-900 border border-zinc-700 rounded-xl p-3 text-sm text-zinc-200 focus:border-primary outline-none resize-none min-h-[100px]"
                        />
                        <div className="flex justify-end gap-2">
                            <button
                                onClick={handleCancelEdit}
                                className="px-3 py-1.5 rounded-lg text-xs font-bold text-zinc-400 hover:bg-zinc-800 transition-colors flex items-center gap-1"
                            >
                                <X size={14} /> Cancelar
                            </button>
                            <button
                                onClick={handleSaveEdit}
                                className="px-3 py-1.5 rounded-lg text-xs font-bold bg-primary text-white hover:bg-primary/90 transition-colors flex items-center gap-1"
                            >
                                <Check size={14} /> Salvar
                            </button>
                        </div>
                    </div>
                ) : (
                    <p className="text-sm leading-relaxed text-zinc-200 whitespace-pre-wrap">{post.content}</p>
                )}
            </div>

            {post.image && (
                <div className="w-full bg-zinc-900">
                    <img src={post.image} alt="Post content" className="w-full max-h-[500px] object-cover" />
                </div>
            )}

            {/* Action Buttons */}
            <div className="p-4 flex items-center gap-6 border-t border-zinc-800/50">
                {/* Botão Like (ThumbsUp) */}
                <button
                    onClick={() => toggleLikePost(post.id)}
                    className={cn(
                        "flex items-center gap-2 transition-colors group",
                        post.isLiked ? "text-primary" : "text-zinc-400 hover:text-primary"
                    )}
                >
                    <ThumbsUp size={20} className={cn("transition-transform", post.isLiked && "fill-current scale-110")} />
                    <span className="text-sm font-medium">{post.likes}</span>
                </button>

                {/* Botão Dislike (ThumbsDown) */}
                <button
                    onClick={() => toggleDislikePost(post.id)}
                    className={cn(
                        "flex items-center gap-2 transition-colors group",
                        post.isDisliked ? "text-red-500" : "text-zinc-400 hover:text-red-500"
                    )}
                >
                    <ThumbsDown size={20} className={cn("transition-transform", post.isDisliked && "fill-current scale-110")} />
                    {post.dislikes > 0 && <span className="text-sm font-medium">{post.dislikes}</span>}
                </button>

                <button
                    onClick={() => setShowComments(!showComments)}
                    className={cn(
                        "flex items-center gap-2 transition-colors ml-2",
                        showComments ? "text-blue-400" : "text-zinc-400 hover:text-blue-400"
                    )}
                >
                    <MessageCircle size={20} />
                    <span className="text-sm font-medium">{totalComments}</span>
                </button>

                <button className="flex items-center gap-2 text-zinc-400 hover:text-green-400 transition-colors ml-auto">
                    <Share2 size={20} />
                </button>
            </div>

            {/* Comments Section */}
            <AnimatePresence>
                {showComments && (
                    <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        className="bg-zinc-950/30 border-t border-zinc-800/50"
                    >
                        <div className="p-4 space-y-4">
                            {/* List */}
                            <div className="space-y-4 max-h-[300px] overflow-y-auto custom-scrollbar pr-2">
                                {post.comments.length > 0 ? (
                                    post.comments.map(comment => (
                                        <CommentItem key={comment.id} comment={comment} postId={post.id} />
                                    ))
                                ) : (
                                    <p className="text-center text-xs text-zinc-500 py-2">Seja o primeiro a comentar!</p>
                                )}
                            </div>

                            {/* Input */}
                            <div className="flex gap-3 items-center pt-2">
                                <div className="w-8 h-8 rounded-full bg-zinc-800 flex-shrink-0 overflow-hidden">
                                    <img src={currentUser.avatar} className="w-full h-full object-cover" />
                                </div>
                                <div className="flex-1 relative">
                                    <input
                                        type="text"
                                        value={newComment}
                                        onChange={(e) => setNewComment(e.target.value)}
                                        placeholder="Escreva um comentário..."
                                        className="w-full bg-zinc-900 border border-zinc-700 rounded-full pl-4 pr-10 py-2 text-sm focus:border-primary outline-none"
                                        onKeyDown={(e) => e.key === 'Enter' && handlePostComment()}
                                    />
                                    <button
                                        onClick={handlePostComment}
                                        disabled={!newComment.trim()}
                                        className="absolute right-1 top-1/2 -translate-y-1/2 p-1.5 text-primary hover:bg-primary/10 rounded-full transition-colors disabled:opacity-50"
                                    >
                                        <Send size={16} />
                                    </button>
                                </div>
                            </div>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </motion.article>
    );
}
