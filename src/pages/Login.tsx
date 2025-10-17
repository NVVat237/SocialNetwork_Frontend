import { Row, Col } from "antd";
import { Link } from "react-router-dom";
import { UserOutlined } from '@ant-design/icons';
import loginBg from "../assets/login-image.png";

const LoginPage = () => {
    return (
        <div
            style={{
                height: "100vh",
                width: "100vw",
                position: "relative",
                overflow: "hidden",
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
                    display: "flex",
                    justifyContent: "flex-end",
                    alignItems: "center",
                    height: "100%",
                    paddingRight: "10%",
                }}
            >
                <div
                    style={{
                        width: "100%",
                        maxWidth: 420,
                        background: "rgba(255, 255, 255, 0.95)",
                        borderRadius: 20,
                        padding: "40px 50px",
                        boxShadow: "0 12px 40px rgba(0, 0, 0, 0.3)",
                        border: "1px solid rgba(0,0,0,0.08)",
                        backdropFilter: "blur(10px)",
                    }}
                >
                    <div style={{ textAlign: "center", marginBottom: 10 }}>
                        <UserOutlined style={{ fontSize: 40, color: "#3b82f6" }} />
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
                            Đăng nhập tài khoản của bạn
                        </h2>
                    </div>

                    <form>
                        <label style={{ color: "#374151", fontSize: 14 }}>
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
                        <label style={{ color: "#374151", fontSize: 14 }}>Mật khẩu</label>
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
                            }}
                        />
                        <button
                            type="submit"
                            style={{
                                width: "100%",
                                padding: "10px",
                                backgroundColor: "#6366f1",
                                color: "white",
                                border: "none",
                                borderRadius: 8,
                                fontWeight: 600,
                                fontSize: 15,
                            }}
                        >
                            Đăng nhập
                        </button>
                    </form>

                    <div
                        style={{
                            textAlign: "center",
                            color: "#6b7280",
                            fontSize: 12,
                            marginTop: 15,
                            marginBottom: 10,
                        }}
                    >
                        Hoặc
                    </div>

                    <div
                        style={{
                            display: "flex",
                            justifyContent: "space-between",
                            marginTop: 15,
                            gap: 10,
                        }}
                    >
                        <button
                            style={{
                                flex: 1,
                                border: "1px solid #d1d5db",
                                borderRadius: 8,
                                padding: "10px",
                                backgroundColor: "white",
                                fontWeight: 500,
                                display: "flex",
                                alignItems: "center",
                                justifyContent: "center",
                                cursor: "pointer",
                            }}
                        >
                            <i
                                className="fa-brands fa-google"
                                style={{
                                    marginRight: 8,
                                    fontSize: 20,
                                    background: "conic-gradient(#EA4335 25%, #FBBC05 25% 50%, #34A853 50% 75%, #4285F4 75%)",
                                    WebkitBackgroundClip: "text",
                                    color: "transparent",
                                }}
                            ></i>
                            Google
                        </button>
                        <button
                            style={{
                                flex: 1,
                                border: "1px solid #d1d5db",
                                borderRadius: 8,
                                padding: "10px",
                                backgroundColor: "white",
                                fontWeight: 500,
                                display: "flex",
                                alignItems: "center",
                                justifyContent: "center",
                                cursor: "pointer",
                            }}
                        >
                            <i
                                className="fa-brands fa-github"
                                style={{ marginRight: 8, color: "#000000", fontSize: 18 }}
                            ></i>
                            GitHub
                        </button>
                    </div>

                    <p style={{ marginTop: 24, textAlign: "center", }}>
                        Bạn chưa có tài khoản? <Link to="/register" style={{ color: '#1D4ED8', fontWeight: 500 }}>Đăng ký ngay</Link>
                    </p>
                </div>
            </div>
        </div>
    );
};

export default LoginPage;
