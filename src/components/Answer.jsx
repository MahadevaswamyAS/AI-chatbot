import { useEffect, useState } from "react"
import { checkheading ,replacecheckheading } from "./helper";
import { dark } from 'react-syntax-highlighter/dist/esm/styles/prism';
import ReactMarkdown from "react-markdown";
import SyntaxHighlighter from "react-syntax-highlighter/dist/cjs/light";
const Answer=({ans,totalresult,index,type})=>{
    const [heading,setheading]=useState(false)
    const [answer,setanswer]=useState(ans);
 useEffect(()=>{
    if(checkheading(ans)){
    setheading(true)
    setanswer(replacecheckheading(ans))
    }
 },[])
 
const renderer={
    code({node, inline, className,children,...props}){
        const match= /language-(\w+)/.exec(className || '');
        return !inline &&match?(
            <SyntaxHighlighter 
            {...props}
            children={String(children).replace(/\n$/,'')}
            language={match[1]}
            style={dark}
            PreTag="div"
            />
        ):(
            <code {...props} className={className}>{children}</code>
        )
    }
}
    return (
        <>
        {
            index==0 && totalresult>1?<span className="pt-2 text-xl block text-white">{answer}</span>:
        heading?<span className="pt-2 text-lg block text-white">{answer}</span>
       :<span className={type=='q'?'pl-1':'pl-5'}>
       <ReactMarkdown components={renderer}>{answer}</ReactMarkdown>
        </span>
    }
        </>
    )
}
export default Answer