export function checkheading(str){
    return /^(\*)(\*)(.*)\*$/.test(str)
}

export function replacecheckheading(str){
    return str.replace(/^(\*)(\*)|(\*)$/g,'')
}  