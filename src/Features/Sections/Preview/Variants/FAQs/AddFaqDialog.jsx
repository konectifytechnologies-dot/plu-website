import { useState, useEffect } from 'react';
import { X, HelpCircle, Check, AlertCircle, MessageSquareText } from 'lucide-react';
import { useDisclosure } from '@mantine/hooks';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogFooter,
  DialogTrigger,
  DialogDescription,
} from "@/components/ui/dialog"
import { Spinner } from '@/components/ui/spinner';
import Notiflix from 'notiflix';
import axios from '@/lib/axios';
import { insertSubsection } from '@/db/dbPost';
import { useSnapshot } from 'valtio';
import { queryParamsStore } from '@/stores/queryParamsStore';

export default function FaqDialog({faq}) {
  const {siteid, page} =  queryParamsStore.state
  const [open, handlers] = useDisclosure(false);
  const [question, setQuestion] = useState('');
  const [answer, setAnswer] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

     const handleSubmit = async()=> {
        setLoading(true)
        if (!question.trim()) {
            setError('FAQ question is required.');
            return;
        }

        if (!answer.trim()) {
            setError('FAQ answer is required.');
            return;
        }
        const que = faq.section_elements.find((el)=> el.data.style === 'h1')
        const ans = faq.section_elements.find((el)=> el.data.style === 'p')
        const params = {
            page_id: page,
            section_id: faq.section_id,
            type: 'custom',
            elements: [
                        {
                            type:'text',
                            content:null,
                            position:1,
                            data:{
                                ...que.data,
                                text:question
                            },
                            styles:{...que.styles},
                            mobileStyles:{...que.mobileStyles},
        
                        },
                        {
                            type:'text',
                            content:null,
                            position:2,
                            data:{
                                ...ans.data,
                                text:answer
                            },
                            styles:{...ans.styles},
                            mobileStyles:{...ans.mobileStyles},
    
                        },
        
                    ]
                }
            const url = `/api/v2/create/subsection/${siteid}`
            const {data} = await axios.post(url, params);
            console.log(data);           
            if(data.code === 3){
                setLoading(false)
                Notiflix.Notify.failure(`${data.error}`, {position:'center-top'})
            }else{
                const newSection = await insertSubsection(data.data);
                Notiflix.Notify.success(`${data.message}`, {position:'center-top'})
                setAnswer('')
                setQuestion('')
                setLoading(false) 
            }
        }


  return (
    <>
    <Dialog open={open} onOpenChange={()=>handlers.toggle()}>
        <DialogTrigger asChild>
            <button className="px-4 py-2 bg-blue-600 text-white rounded-lg text-sm font-semibold">
            + Add FAQ
          </button>
        </DialogTrigger>
        <DialogContent className="sm:max-w-[720px]">
            <DialogHeader className="px-6 py-4 border-b flex-row items-center justify-between">
                <DialogTitle className="text-base font-semibold">
                    <h2 className="text-xl font-bold text-gray-900">Add New FAQ</h2>
                </DialogTitle>
                <DialogDescription>
                    <p className="text-xs sm:text-sm font-figtree text-gray-500">Provide a clear question and detailed answer for your users.</p>
                </DialogDescription>
            </DialogHeader>
                <form id="faq-form"  className="p-6 overflow-y-auto space-y-5 flex-1">
                {error && (
                    <div className="p-3 bg-red-50 border border-red-200 rounded-xl flex items-center gap-2 text-xs text-red-700 font-medium">
                    <AlertCircle className="w-4 h-4 shrink-0 text-red-500" />
                    <span>{error}</span>
                    </div>
                )}

                {/* Question Input */}
                <div>
                    <div className="flex items-center justify-between mb-1.5">
                    <label className="block text-sm font-semibold text-gray-700">
                        Question <span className="text-red-500">*</span>
                    </label>
                    <span className="text-xs text-gray-400 font-normal">
                        {question.length}/120
                    </span>
                    </div>
                    <input
                    type="text"
                    required
                    maxLength={120}
                    value={question}
                    onChange={(e) => {
                        setQuestion(e.target.value);
                        if (error) setError('');
                    }}
                    placeholder="e.g. What is your refund policy?"
                    className="w-full px-4 py-2.5 bg-gray-50 border border-gray-200 rounded-xl text-sm text-gray-900 placeholder-gray-400 focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all font-medium"
                    />
                </div>

                {/* Answer Textarea */}
                <div>
                    <div className="flex items-center justify-between mb-1.5">
                    <label className="block text-sm font-semibold text-gray-700">
                        Answer <span className="text-red-500">*</span>
                    </label>
                    <span className="text-xs text-gray-400 font-normal">
                        {answer.length}/500
                    </span>
                    </div>
                    <textarea
                    required
                    rows={4}
                    maxLength={500}
                    value={answer}
                    onChange={(e) => {
                        setAnswer(e.target.value);
                        if (error) setError('');
                    }}
                    placeholder="Write a clear and informative explanation..."
                    className="w-full px-4 py-2.5 bg-gray-50 border border-gray-200 rounded-xl text-sm text-gray-900 placeholder-gray-400 focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all leading-relaxed"
                    />
                </div>

                {/* Live Preview Box */}
                {(question.trim() || answer.trim()) && (
                    <div>
                    <label className="block text-xs font-semibold text-gray-400 uppercase tracking-wider mb-2">
                        Card Preview
                    </label>
                    <div className="p-4 bg-gray-50/80 rounded-xl border border-gray-200 space-y-1.5">
                        <div className="flex items-start gap-2">
                        <MessageSquareText className="w-4 h-4 text-blue-600 shrink-0 mt-0.5" />
                        <h4 className="font-semibold text-sm text-gray-900">
                            {question || 'Question preview...'}
                        </h4>
                        </div>
                        <p className="text-xs text-gray-600 pl-6 leading-relaxed">
                        {answer || 'Answer preview will appear here...'}
                        </p>
                    </div>
                    </div>
                )}
            </form>
            <DialogFooter>
                <button
                    type="button"
                    onClick={()=>handlers.close()}
                    className="px-4 py-2 text-sm font-medium text-gray-700 bg-white border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors"
                >
                    Cancel
                </button>

                <button
                    type="button"
                    onClick={handleSubmit}
                    form="faq-form"
                    className="px-5 py-2 text-sm font-semibold text-white bg-blue-600 hover:bg-blue-700 rounded-lg shadow-xs transition-all flex items-center gap-2"
                >
                    {loading ? 
                        <>
                            <Spinner /> Loading...
                        </>
                        :
                        <>
                        <Check className="w-4 h-4" />Add FAQ
                        </>
                    }
                </button>
            </DialogFooter>
        </DialogContent>
    </Dialog>
    </>
  );
}