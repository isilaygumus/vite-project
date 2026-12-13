interface MsgPopupProps{
    msg:string;
    onClose: () => void;
}

const MsgPopup = ({ msg, onClose }: MsgPopupProps) => {
    return(
        <div className="massage-popup">
            <span>{msg}</span>
            <button onClick={onClose}>
                x
            </button>
        </div>
    );
};

export default MsgPopup;