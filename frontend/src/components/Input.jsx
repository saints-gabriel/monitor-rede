export const Input = ({innertxt, type, value, onChange}) => {
    return (
        <input
        type={type}
        value={value}
        placeholder={innertxt}
        onChange={onChange}
        className='p-[10px] rounded-sm w-[40%] border-[2px] border-black rounded-sm text-white'/>
    )
}