function InputLivro({ label, type = 'text', placeholder, value, onChange }) {
    return (
        <div className="grupo-campo">
            <label>{label}</label>
            <input
                type={type}
                placeholder={placeholder}
                value={value}
                onChange={onChange}
            />
        </div>
    )
}

export default InputLivro