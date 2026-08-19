export const Input = ({innertxt, type, value}) => {
    return (
        <input type={type} value={value} placeholder={innertxt} className='p-[10px] rounded-sm w-auto border-[2px] border-black rounded-sm'/>
    )
}