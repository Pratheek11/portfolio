"use client";

import { createContext, Suspense, use, useContext, useEffect, useRef, useState } from "react";
import { useSearchParams } from "next/navigation";
import { PageContext } from "@/app/pageContext";
import ChatUtil from "@/utils/ChatUtil";
import InfoUtil from "@/utils/InfoUtil";
import ReactMarkdown from 'react-markdown';
import useBatchedTyping from '@/hooks/useBatchedTyping';
        
type Chat = {
    from: string;
    message: string;
}

function ChatContent() {
    const chatUtil = useRef(new ChatUtil()).current;
    const infoUtil = useRef(new InfoUtil()).current;
    const searchParams = useSearchParams();
    const id = searchParams.get('id');
    const [typingMessage, setTypingMessage] = useState("");
    let {page, ids, messages, setState} = useContext(PageContext);
    const [currentMessages, setCurrentMessages] = useState<Chat[]>([]);
    const [loading, setLoading] = useState(false);
    const open = typingMessage.startsWith("/");
    const [/*typingResponse*/, /*setTypingResponse*/] = useState("");
    const typingIntervalRef = useRef<number | null>(null); // left for compatibility if needed
    const { displayed: typingDisplayed, isTyping, start: startTyping, stop: stopTyping } = useBatchedTyping();
    const TYPING_BATCH_SIZE = 2;
    const TYPING_DELAY = 120;
    const [typingTargetIndex, setTypingTargetIndex] = useState<number | null>(null);
    const [typingFinalText, setTypingFinalText] = useState<string | null>(null);
    const messagesContainerRef = useRef<HTMLDivElement | null>(null);
    const messagesEndRef = useRef<HTMLDivElement | null>(null);

    useEffect(() => {
        return () => {
            if (typingIntervalRef.current !== null) {
                window.clearInterval(typingIntervalRef.current);
            }
            stopTyping();
        };
    }, []);

    // keep container scrolled when size changes
    useEffect(() => {
        const container = messagesContainerRef.current;
        if (!container || typeof ResizeObserver === 'undefined') return;
        const ro = new ResizeObserver(() => scrollToBottom(true));
        ro.observe(container);
        return () => ro.disconnect();
    }, [messagesContainerRef.current]);

    const scrollToBottom = (smooth = true) => {
        const container = messagesContainerRef.current;
        if (container) {
            // prefer scrolling the container to avoid scrolling the whole page
            try {
                container.scrollTo({ top: container.scrollHeight, behavior: smooth ? 'smooth' : 'auto' });
            } catch (e) {
                container.scrollTop = container.scrollHeight;
            }
            return;
        }
        if (messagesEndRef.current) {
            messagesEndRef.current.scrollIntoView({ behavior: smooth ? 'smooth' : 'auto', block: 'end' });
        }
    };


    const handleSendMessage = (message?: string) => {

        const messageToSend = message ?? typingMessage;

        console.log("Sending Message: " + messageToSend);

        if(messageToSend.trim() === "") return;
        
        let updatedMessages: Chat[] = [];
        const userMessage = {from: 'user', message: messageToSend};
        const botMessage = {from: 'bot', message: "..."};
        // setTypingResponse("...");
        
        if(!id) {
            const newId = crypto.randomUUID();
            updatedMessages = [userMessage, botMessage];
            setState('ids', [...ids, newId]);
            const newMap = new Map(messages);
            newMap.set(newId, updatedMessages);
            setState('messages', newMap);
            setCurrentMessages(updatedMessages);
            const url = new URL(window.location.href);
            url.searchParams.set('id', newId);
            window.history.pushState({}, '', url.toString());
        } else {
            updatedMessages = [...currentMessages, userMessage, botMessage];
            setCurrentMessages(updatedMessages);
            const newMap = new Map(messages);
            newMap.set(id!, updatedMessages);
            setState('messages', newMap);
        }
        
        setTypingMessage("");
        // ensure scroll to new message
        // stop any ongoing typing bound to previous message
        stopTyping();
        setTypingTargetIndex(null);
        setTimeout(() => scrollToBottom(false), 0);
        botResponse(updatedMessages, messageToSend);
    }

    const getResponseMessage = (response: string): string => {
        let str: any = "";
        if(response === chatUtil.GREET) {
            str = chatUtil.greetBack[Math.floor(Math.random() * chatUtil.greetBack.length)];
        }
        if(response === chatUtil.ABOUT) {
            str = <div dangerouslySetInnerHTML={{ __html: infoUtil.getAbout() }} />;
        }
        if(response === chatUtil.CONTACT) {
            str = <div dangerouslySetInnerHTML={{ __html: infoUtil.getContact() }} />;
        }
        if(response === chatUtil.TRAINED) {
            str = <div dangerouslySetInnerHTML={{ __html: infoUtil.getTrainedInfo() }} />;
        }
        if(response === chatUtil.SKILLS) {
            str = <div dangerouslySetInnerHTML={{ __html: infoUtil.getSkills() }} />;
        }
        if(response === chatUtil.EXPERIENCE) {
            str = <div dangerouslySetInnerHTML={{ __html: infoUtil.getExperience() }} />;
        }
        if(response === chatUtil.PROJECTS) {
            str = <div dangerouslySetInnerHTML={{ __html: infoUtil.getProjects() }} />;
        }
        return str;
    }

    const handleShortcutClick = (shortcut: string) => {
        setTypingMessage(shortcut);
        handleSendMessage(shortcut);
    }

    const botResponse = async (updatedMessages: Chat[], message: string) => {
        setLoading(true);
        let vec = await chatUtil.vectorizeMessage(message.toLowerCase());
        console.log("Message Vector: " + vec);
        let str: any = "";
        try {
            str = await chatUtil.similaritySearch(vec);
            console.log("Bot Response: " + str);
        } catch (error) {
            console.log("Bot Response Error:", error);
            str = error as string;
        }
        if(str === chatUtil.GREET) {
            str = chatUtil.greetBack[Math.floor(Math.random() * chatUtil.greetBack.length)];
        }
        if(str === chatUtil.ABOUT) {
            str = infoUtil.getAbout();
        }
        if(str === chatUtil.CONTACT) {
            str = infoUtil.getContact();
        }
        if(str === chatUtil.TRAINED) {
            str = infoUtil.getTrainedInfo();
        }
        if(str === chatUtil.SKILLS) {
            str = infoUtil.getSkills();
        }
        if(str === chatUtil.EXPERIENCE) {
            str = infoUtil.getExperience();
        }
        if(str === chatUtil.PROJECTS) {
            str = infoUtil.getProjects();
        }
        setTimeout(() => {
            updatedMessages.pop();
            // insert placeholder bot message; the real text will be applied when typing finishes
            const updatedList = [...updatedMessages, {from: 'bot', message: '...'}]
            setCurrentMessages(updatedList);
            // update stored messages immutably
            const newMap = new Map(messages);
            newMap.set(id!, updatedList);
            setState('messages', newMap);
            // scroll then start typing effect
            setTimeout(() => scrollToBottom(true), 0);
            // mark which message index will receive the typing overlay and save final text
            const targetIndex = updatedList.length - 1;
            setTypingTargetIndex(targetIndex);
            setTypingFinalText(String(str ?? ""));
            startTyping(String(str ?? ""), TYPING_BATCH_SIZE, TYPING_DELAY);
            setTypingMessage("");
        }, 2000);
    }
    // typingEffect removed in favor of `useBatchedTyping` hook
    useEffect(() => {
        // When displayed typing changes, ensure scrolling keeps up
        scrollToBottom(true);
        if (!isTyping) {
            setLoading(false);
            // typing finished: apply final text (if available) to the target message, then clear target
            if (typingTargetIndex !== null && typingFinalText !== null) {
                const updated = [...currentMessages];
                if (updated[typingTargetIndex]) {
                    updated[typingTargetIndex] = { ...updated[typingTargetIndex], message: typingFinalText };
                    setCurrentMessages(updated);
                    const newMap = new Map(messages);
                    newMap.set(id!, updated);
                    setState('messages', newMap);
                }
                setTypingFinalText(null);
                setTypingTargetIndex(null);
            } else {
                setTypingTargetIndex(null);
            }
        }
    }, [typingDisplayed, isTyping]);

    return (
        <div className="relative flex h-full flex-col items-center justify-center bg-[#f5f6f2]">
            <div ref={messagesContainerRef} className="h-full w-full overflow-auto">
            {currentMessages.length === 0 ? (
                <section className="mx-auto flex min-h-full w-full max-w-5xl flex-col justify-center px-5 pb-32 pt-10 md:px-10">
                    <div className="mb-7 flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.12em] text-[#526356]">
                        <span className="h-2 w-2 rounded-full bg-[#71a985]" />
                        Software developer · Bangalore, India
                    </div>
                    <h1 className="max-w-3xl text-5xl font-semibold leading-[1.04] tracking-tight text-[#17231d] md:text-7xl">
                        I build useful things for the web.
                    </h1>
                    <p className="mt-6 max-w-2xl text-base leading-7 text-[#59645c] md:text-lg">
                        I’m Pratheek, a software developer working across product interfaces, backend systems, and practical AI. Explore my work or ask me anything.
                    </p>
                    <div className="mt-7 flex flex-wrap gap-2" aria-label="Core technologies">
                        {["TypeScript", "React", "Spring Boot", "Python", "LLM integrations"].map((skill) => (
                            <span key={skill} className="rounded-full border border-[#d9ded6] px-3 py-1.5 text-xs font-medium text-[#405047]">{skill}</span>
                        ))}
                    </div>
                    <div className="mt-10 grid max-w-3xl gap-3 sm:grid-cols-3">
                        {[
                            ["01", "See selected projects", "Projects"],
                            ["02", "Explore my experience", "Experience"],
                            ["03", "What can I help with?", "Skills"],
                        ].map(([number, label, prompt]) => (
                            <button key={number} type="button" onClick={() => handleShortcutClick(prompt)} className="group flex min-h-20 items-center justify-between rounded-lg border border-[#d9ded6] bg-white/70 px-4 py-3 text-left transition-colors hover:border-[#789b7f] hover:bg-white">
                                <span><span className="mb-1 block text-[10px] font-semibold tracking-wider text-[#809087]">{number}</span><span className="text-sm font-medium text-[#26352b]">{label}</span></span>
                                <span aria-hidden="true" className="text-lg text-[#67836d] transition-transform group-hover:translate-x-1">↗</span>
                            </button>
                        ))}
                    </div>
                    <a href="/PratheekBJ.pdf" target="_blank" rel="noreferrer" className="mt-6 w-fit text-sm font-medium text-[#405047] underline decoration-[#a8b7aa] underline-offset-4 hover:text-[#17231d]">View résumé <span aria-hidden="true">↗</span></a>
                </section>
            ) : (
            <div className="mx-auto flex w-full max-w-4xl flex-col gap-6 px-5 pb-32 pt-8 md:px-10">
                {
                    currentMessages.map((chat, index) => {
                        return (
                            <div key={index} className="w-full">
                                {chat.from === 'user' ? (
                                    <div className="flex flex-col justify-end bg-black text-white p-2 rounded-lg w-max break-words justify-self-end animate-slide-right">
                                        <p>{chat.message}</p>
                                    </div>
                                ) : (
                                    <div className={` text-black p-2 rounded-lg w-full break-words justify-self-start animate-slide-left 
                                        ${typeof chat.message === "string" && chat.message.includes("I am not capable") ? 'bg-[#fe4747]' : ''}`}>
                                        {typeof chat.message === "string" && chat.message.toLowerCase().includes("resume") ? 
                                            <div className="flex items-center gap-2 ml-1">
                                                <h4>Resume</h4>
                                                <a href="/PratheekBJ.pdf" target="_blank" rel="noreferrer" aria-label="Open résumé" className="rounded-full border border-[#d9ded6] px-3 py-1 text-sm hover:bg-white">Download ↗</a>
                                            </div>
                                            : 
                                            typeof chat.message === "string" ? (
                                                <div className="prose prose-sm max-w-none text-black">
                                                    {(() => {
                                                        const isTypingTarget = typingTargetIndex !== null && index === typingTargetIndex;
                                                        const renderedText = isTypingTarget ? (typingDisplayed || chat.message) : chat.message;
                                                        const showTypingDots = renderedText === '...' && chat.message === '...';
                                                        return showTypingDots ? (
                                                            <span className="inline-flex items-center gap-1">
                                                                <span className="w-2 h-2 rounded-full bg-black animate-pulse" />
                                                                <span className="w-2 h-2 rounded-full bg-black opacity-70 animate-pulse" style={{ animationDelay: '0.15s' }} />
                                                                <span className="w-2 h-2 rounded-full bg-black opacity-40 animate-pulse" style={{ animationDelay: '0.3s' }} />
                                                            </span>
                                                        ) : (
                                                            <ReactMarkdown 
                                                                components={{
                                                                    h1: ({node, ...props}) => <h1 className="text-lg font-bold my-2" {...props} />,
                                                                    h2: ({node, ...props}) => <h2 className="text-base font-bold my-2" {...props} />,
                                                                    h3: ({node, ...props}) => <h3 className="text-sm font-bold my-1" {...props} />,
                                                                    ul: ({node, ...props}) => <ul className="list-disc ml-4 my-2" {...props} />,
                                                                    ol: ({node, ...props}) => <ol className="list-decimal ml-4 my-2" {...props} />,
                                                                    li: ({node, ...props}) => <li className="my-1" {...props} />,
                                                                    a: ({node, ...props}) => <a className="text-blue-500 underline" target="_blank" rel="noopener noreferrer" {...props} />,
                                                                    p: ({node, ...props}) => <p className="my-2" {...props} />,
                                                                    strong: ({node, ...props}) => <strong className="font-bold" {...props} />,
                                                                    em: ({node, ...props}) => <em className="italic" {...props} />,
                                                                }}
                                                            >
                                                                {renderedText}
                                                            </ReactMarkdown>
                                                        );
                                                    })()}
                                                </div>
                                            ) : (
                                                chat.message
                                            )
                                        }
                                    </div>
                                )}
                                { (index === currentMessages.length - 1) ?
                                    <div className="w-full h-26">
                                    </div>
                                    :
                                    null
                                }
                            </div>
                        )
                    })
                }
                </div>
                )}
                    <div role="status" aria-live="polite" className="sr-only">{typingDisplayed}</div>
                    <div ref={messagesEndRef} />
            </div>
            <div className={`
                    absolute bottom-0 w-full flex h-24 justify-center
                    transition-all duration-300 ease-in-out
                    `}
            >
                    <div
                        className={`
                            absolute bottom-full w-[calc(100%-2.5rem)] max-w-4xl md:w-[calc(100%-5rem)]
                            flex justify-center
                            transition-all duration-150 ease-out
                            ${open 
                                ? "translate-y-0 opacity-100" 
                                : "translate-y-2 opacity-0 pointer-events-none"}
                        `}
                    >
                        <div className="flex max-h-56 w-[95%] flex-col overflow-auto rounded-t-lg border border-[#d9ded6] border-b-0 bg-white">
                            {["About", "Experience", "Projects", "Skills", "Contact", "Get me Resume", "How are you Trained ?"].map((shortcut) => (
                                <button key={shortcut} type="button" onClick={() => handleShortcutClick(shortcut)} className="w-full border-b border-[#edf0eb] px-4 py-3 text-left text-sm text-[#26352b] hover:bg-[#f5f6f2]">/{shortcut.toLowerCase().replaceAll(" ", "-")}</button>
                            ))}
                        </div>
                    </div>
                <div
                    className="w-[calc(100%-2.5rem)] max-w-4xl rounded-xl border border-[#d9ded6] bg-white p-2 shadow-[0_8px_32px_rgba(23,35,29,0.08)] md:w-[calc(100%-5rem)]"
                >
                    <div className="flex h-14 items-center gap-3">
                        <textarea placeholder="Ask about my work, skills, or experience..." aria-label="Message Pratheek" disabled={loading} value={typingMessage} onChange={(event) => setTypingMessage(event.target.value)} onKeyDown={(event) => { if (event.key === "Enter" && !event.shiftKey) { event.preventDefault(); handleSendMessage(); } }} rows={1} className="h-full min-w-0 flex-1 resize-none bg-transparent px-3 py-4 text-sm text-[#17231d] outline-none placeholder:text-[#89948b] disabled:opacity-50" />
                        <button type="button" onClick={() => handleSendMessage()} disabled={loading || typingMessage.trim() === ""} aria-label="Send message" className="grid h-10 w-10 shrink-0 place-items-center rounded-lg bg-[#24382a] text-xl text-white transition-colors hover:bg-[#3b5942] disabled:cursor-not-allowed disabled:opacity-40">↑</button>
                    </div>
                </div>
            </div>
        </div>
    );
}

export default function Chat() {
    return (
        <Suspense fallback={<div>Loading...</div>}>
            <ChatContent />
        </Suspense>
    );
}