import { useState } from "react";
import { FaEye, FaEyeSlash } from "react-icons/fa6";

export default function ProgramPassword({ value, onChange, autoComplete }) {
  const [visible, setVisible] = useState(false);

  return (
    <div className="program-field">
      <label htmlFor="account-password">Password</label>
      <div className="program-password">
        <input
          id="account-password"
          type={visible ? "text" : "password"}
          name="password"
          autoComplete={autoComplete}
          value={value}
          onChange={onChange}
          required
        />
        <button type="button" onClick={() => setVisible(!visible)} aria-label={visible ? "Hide password" : "Show password"}>
          {visible ? <FaEyeSlash aria-hidden="true" /> : <FaEye aria-hidden="true" />}
        </button>
      </div>
    </div>
  );
}
