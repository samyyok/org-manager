export default function Success(){
    return(
        
        <div className="flex flex-col gap-5">
            <div className="relative w-full h-5 rounded-full bg-black mb-0">
            <div className="absolute left-1/40 top-1/5 h-3 w-40
             rounded-full bg-yellow-300" />
            </div>
            <label className="text-4xl font-bold text-black mb-8">Account Created!</label>
            <label className="text-base">let's get your account set up</label>
            <button className="w-full rounded-full bg-black text-white text-base font-semibold py-3 hover:bg-black/80 transition-colors"
            > Continue </button>
        </div>
    )
}