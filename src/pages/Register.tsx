import React from "react";
import { Link } from "react-router-dom";
import { UserAddOutlined } from '@ant-design/icons';
import loginBg from "../assets/login-image.png";

const RegisterPage = () => {
    return (
        <div
            style={{
                height: "100vh",
                width: "100vw",
                position: "relative",
                overflow: "hidden",
                fontFamily:
                    '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", Arial',
                background: "#fff",
            }}
        >
        
            <div
                style={{
                    position: "absolute",
                    inset: 0,
                    backgroundImage: `url(${loginBg})`,
                    backgroundRepeat: "no-repeat",
                    backgroundPosition: "center",
                    backgroundSize: "100% 100%", 
                    zIndex: 0,
                }}
            ></div>

            <div
                style={{
                    position: "relative",
                    zIndex: 2,
                    height: "100%",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "flex-end",
                    paddingRight: "9%",
                }}
            >
                <div
                    style={{
                        width: 440,
                        maxWidth: "86vw",
                        background: "#ffffff",
                        borderRadius: 12,
                        padding: "36px 42px",
                        boxShadow: "0 12px 40px rgba(0, 0, 0, 0.3)",
                        border: "1px solid rgba(0,0,0,0.08)",
                    }}
                >
                    <div style={{ textAlign: "center", marginBottom: 10 }}>
                        <UserAddOutlined style={{ fontSize: 40, color: "#3b82f6" }} />
                    </div>

                    <div style={{ textAlign: "center", marginBottom: 10 }}>
                        <h2
                            style={{
                                margin: 0,
                                fontWeight: 500,
                                color: "#0f172a",
                                fontSize: 20,
                            }}
                        >
                            Đăng ký tài khoản
                        </h2>
                    </div>

                    <div
                        style={{
                            textAlign: "center",
                            color: "#6b7280",
                            fontSize: 12,
                            marginTop: 6,
                            marginBottom: 10,
                        }}
                    >
                        Hoặc đăng ký với
                    </div>

                    <div
                        style={{
                            display: "flex",
                            justifyContent: "center",
                            gap: 14,
                            marginBottom: 8,
                        }}
                    >
                        <div
                            style={{
                                width: 44,
                                height: 44,
                                borderRadius: "50%",
                                background: "#2d4f9f",
                                display: "flex",
                                alignItems: "center",
                                justifyContent: "center",
                                color: "#fff",
                                fontWeight: 700,
                                cursor: "pointer",
                            }}
                        >
                            f
                        </div>
                        <div
                            style={{
                                width: 44,
                                height: 44,
                                borderRadius: "50%",
                                background:
                                    "conic-gradient(#f44336 0deg, #ff9800 90deg, #34a853 180deg, #4285f4 270deg)",
                                display: "flex",
                                alignItems: "center",
                                justifyContent: "center",
                                color: "#fff",
                                fontWeight: 700,
                                cursor: "pointer",
                            }}
                        >
                            G
                        </div>
                        <div
                            style={{
                                width: 44,
                                height: 44,
                                borderRadius: "50%",
                                background: "#0a66c2",
                                display: "flex",
                                alignItems: "center",
                                justifyContent: "center",
                                color: "#fff",
                                fontWeight: 700,
                                cursor: "pointer",
                            }}
                        >
                            in
                        </div>
                        <div
                            style={{
                                width: 44,
                                height: 44,
                                borderRadius: "50%",
                                background: "#2ea0e8",
                                display: "flex",
                                alignItems: "center",
                                justifyContent: "center",
                                color: "#fff",
                                fontWeight: 700,
                                cursor: "pointer",
                            }}
                        >
                            ⎈
                        </div>
                    </div>

                    <form>

                        <label
                            style={{ color: "#374151", fontSize: 14, display: "block" }}
                        >
                            Email
                        </label>
                        <input
                            type="email"
                            placeholder="you@example.com"
                            style={{
                                width: "100%",
                                padding: "10px 14px",
                                borderRadius: 8,
                                border: "1px solid #d1d5db",
                                marginBottom: 15,
                                backgroundColor: "#ffffff",
                                color: "#111827",
                            }}
                        />

                        <label
                            style={{ color: "#374151", fontSize: 14, display: "block" }}
                        >
                            Mật khẩu
                        </label>
                        <input
                            type="password"
                            placeholder="********"
                            style={{
                                width: "100%",
                                padding: "10px 14px",
                                borderRadius: 8,
                                border: "1px solid #d1d5db",
                                marginBottom: 20,
                                backgroundColor: "#ffffff",
                                color: "#111827",
                            }}
                        />

                        <label
                            style={{ color: "#374151", fontSize: 14, display: "block" }}
                        >
                            Nhập lại mật khẩu
                        </label>
                        <input
                            type="password"
                            placeholder="********"
                            style={{
                                width: "100%",
                                padding: "10px 14px",
                                borderRadius: 8,
                                border: "1px solid #d1d5db",
                                marginBottom: 20,
                                backgroundColor: "#ffffff",
                                color: "#111827",
                            }}
                        />

                        <button
                            type="submit"
                            style={{
                                width: "100%",
                                padding: "10px",
                                backgroundColor: "#6366f1",
                                color: "#ffffff",
                                border: "none",
                                borderRadius: 8,
                                fontWeight: 600,
                                fontSize: 15,
                                cursor: "pointer",
                            }}
                        >
                            Đăng ký
                        </button>

                        <p style={{ marginTop: 24, textAlign: "center", }}>
                            Bạn đã có tài khoản? <Link to="/login" style={{ color: '#1D4ED8', fontWeight: 500 }}>Đăng nhập ngay</Link>
                        </p>
                    </form>
                </div>
            </div>
        </div>
    );
};

export default RegisterPage;
