import React from 'react';
import { Plus, Trash2, ImageIcon } from 'lucide-react';

interface ContentEditorProps {
    sectionId: string;
    type: string;
    data: any;
    onUpdate: (key: string, value: any) => void;
    onImageUpload: (key: string, index?: number) => void;
    onItemAdd: () => void;
    onItemRemove: (index: number) => void;
    onItemUpdate: (index: number, key: string, value: any) => void;
}

const ContentEditor: React.FC<ContentEditorProps> = ({ sectionId, type, data, onUpdate, onImageUpload, onItemAdd, onItemRemove, onItemUpdate }) => {
    if (!data) return <div>Select a section</div>;

    return (
        <div className="space-y-6">
            {/* Main Fields */}
            <div className="space-y-4 bg-white p-4 rounded-xl border">
                <h3 className="font-bold text-gray-700">Content</h3>
                {data.title !== undefined && (
                    <div><label className="text-xs text-gray-500 uppercase font-bold">Title</label>
                    <input className="w-full border p-2 rounded" value={data.title} onChange={e => onUpdate('title', e.target.value)} /></div>
                )}
                {data.description !== undefined && (
                    <div><label className="text-xs text-gray-500 uppercase font-bold">Description</label>
                    <textarea className="w-full border p-2 rounded" rows={3} value={data.description} onChange={e => onUpdate('description', e.target.value)} /></div>
                )}
                 {data.image !== undefined && (
                    <div><label className="text-xs text-gray-500 uppercase font-bold">Image</label>
                    <div className="flex gap-2"><input className="flex-1 border p-2 rounded" value={data.image} onChange={e => onUpdate('image', e.target.value)} /><button onClick={() => onImageUpload('image')} className="p-2 bg-gray-100 rounded"><ImageIcon size={16}/></button></div></div>
                )}
            </div>

            {/* Items Loop */}
            {data.items && Array.isArray(data.items) && (
                <div className="space-y-3">
                    <div className="flex justify-between items-center"><h3 className="font-bold text-gray-700">Items</h3><button onClick={onItemAdd} className="text-xs bg-blue-50 text-blue-600 px-2 py-1 rounded flex items-center gap-1"><Plus size={12}/> Add</button></div>
                    {data.items.map((item: any, idx: number) => (
                        <div key={idx} className="border p-3 rounded-lg relative bg-gray-50">
                            <button onClick={() => onItemRemove(idx)} className="absolute top-2 right-2 text-red-400"><Trash2 size={14}/></button>
                            <div className="space-y-2 pr-6">
                                {Object.keys(item).map(k => (
                                    <div key={k}>
                                        <label className="text-[10px] text-gray-400 uppercase">{k}</label>
                                        <input className="w-full border p-1 rounded text-sm" value={item[k]} onChange={e => onItemUpdate(idx, k, e.target.value)} />
                                    </div>
                                ))}
                            </div>
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
};
export default ContentEditor;