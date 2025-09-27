import Answer from "./Answer";
export function Questionandanswer({item,index}) {
    

    return (
     <>
     <div
                  key={index + Math.random()}
                  className={item.type == "q" ? "flex justify-end" : ""}
                >
                  {item.type == "q" ? (
                    <li
                      key={index + Math.random()}
                      className="text-right p-1 border-8 dark:bg-zinc-700 dark:border-zinc-700 bg-red-100 border-red-100 rounded-tl-3xl rounded-br-3xl rounded-bl-3xl w-fit"
                    >
                      <Answer
                        ans={item.text}
                        totalresult={1}
                        index={index}
                        type={item.type}
                      />
                    </li>
                  ) : (
                    item.text.map((ansitem, ansindex) => (
                      <li
                        key={ansindex + Math.random()}
                        className="text-left p-1"
                      >
                        <Answer
                          ans={ansitem}
                          totalresult={item.length}
                          type={item.type}
                          index={ansindex}
                        />
                      </li>
                    ))
                  )}
                </div>
     </>
    )
}