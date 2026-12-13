export function formatDate(date: string){
    if(date == "") return "-"
    return date.slice(0,19).replace("T", " ")
}