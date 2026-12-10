import React, { useState } from "react";
import "./dashboard.css";
import {
  complaintStats,
  categoryBreakdown,
  knowledgeStats,
  initialComplaints,
  initialDocuments,
  initialChats,
  labRecords,
} from "./mockData";

const NAV_ITEMS = [
  "Overview",
  "AI Assistant",
  "Complaints",
  "Knowledge Base",
  "Labs & Timetable",
];

const DashboardLayout = () => {
  const [role, setRole] = useState("HOD");
  const [activeNav, setActiveNav] = useState("Overview");
  const [dateRange, setDateRange] = useState("This Month");

  const [complaints, setComplaints] = useState(initialComplaints);
  const [documents, setDocuments] = useState(initialDocuments);
  const [chats, setChats] = useState(initialChats);
  const [chatInput, setChatInput] = useState("");

  // New complaint form state
  const [newTitle, setNewTitle] = useState("");
  const [newCategory, setNewCategory] = useState("Infrastructure");
  const [newLocation, setNewLocation] = useState("");

  // New document upload state
  const [docTitle, setDocTitle] = useState("");
  const [docType, setDocType] = useState("Notice");

  const handleStatusChange = (id, nextStatus) => {
    setComplaints((prev) =>
      prev.map((c) => (c.id === id ? { ...c, status: nextStatus } : c))
    );
  };

  const handleComplaintSubmit = (e) => {
    e.preventDefault();
    if (!newTitle.trim()) return;
    const nextId = `CMP-00${62 + complaints.length}`;
    const created = {
      id: nextId,
      title: newTitle.trim(),
      category: newCategory,
      location: newLocation.trim() || "AI & DS Dept",
      priority: newCategory === "Internet / Technical" ? "High" : "Medium",
      status: "Submitted",
      assignedTo: "Prof. Aghav",
      createdAt: "2026-12-11",
    };
    setComplaints([created, ...complaints]);
    setNewTitle("");
    setNewLocation("");
  };

  const handleDocumentUpload = (e) => {
    e.preventDefault();
    if (!docTitle.trim()) return;
    const created = {
      id: documents.length + 1,
      title: docTitle.trim(),
      type: docType,
      version: "v1.0",
      status: "Pending Review",
      uploadedBy: "Prof. Aghav",
    };
    setDocuments([created, ...documents]);
    setDocTitle("");
  };

  const handleChatSend = (e) => {
    e.preventDefault();
    if (!chatInput.trim()) return;
    const q = chatInput.trim();
    const isDoubt =
      q.toLowerCase().includes("explain") ||
      q.toLowerCase().includes("solve") ||
      q.toLowerCase().includes("what is");

    const userMsg = { id: Date.now(), sender: "student", text: q };
    const agentMsg = {
      id: Date.now() + 1,
      sender: "agent",
      agent: isDoubt ? "Doubt-Solving Agent" : "Knowledge Agent",
      text: isDoubt
        ? "Step-by-step response routed via Doubt-Solving Agent (connect FastAPI /chat endpoint to stream live LangGraph output)."
        : "Retrieved from approved department repository via Knowledge Agent (connect FastAPI /chat endpoint for live ChromaDB citations).",
      source: isDoubt ? "BE AI & DS Approved Notes" : "Department Knowledge Base",
      feedback: null,
    };
    setChats([...chats, userMsg, agentMsg]);
    setChatInput("");
  };

  const handleFeedback = (id, value) => {
    setChats((prev) =>
      prev.map((m) => (m.id === id ? { ...m, feedback: value } : m))
    );
  };

  const getBadgeClass = (value) => {
    const v = value.toLowerCase();
    if (v.includes("high") || v.includes("overdue") || v.includes("expired"))
      return "badge badge-high";
    if (v.includes("resolved") || v.includes("active") || v.includes("closed"))
      return "badge badge-resolved";
    return "badge badge-medium";
  };

  const renderChatWidget = () => (
    <div className="card">
      <h2>Multi-Agent Assistant (LangGraph Router)</h2>
      <div className="chat-box">
        {chats.map((m) =>
          m.sender === "student" ? (
            <div key={m.id} className="msg msg-student">
              {m.text}
            </div>
          ) : (
            <div key={m.id} className="msg msg-agent">
              <div className="agent-header">
                <span className="agent-tag">{m.agent}</span>
              </div>
              <div>{m.text}</div>
              {m.source && <div className="source-pill">Source: {m.source}</div>}
              <div className="feedback-row">
                <span>Was this helpful?</span>
                <button
                  type="button"
                  className={`btn-outline ${m.feedback === "Yes" ? "selected" : ""}`}
                  onClick={() => handleFeedback(m.id, "Yes")}
                >
                  Yes
                </button>
                <button
                  type="button"
                  className={`btn-outline ${m.feedback === "No" ? "selected" : ""}`}
                  onClick={() => handleFeedback(m.id, "No")}
                >
                  No
                </button>
              </div>
            </div>
          )
        )}
      </div>
      <form className="chat-input-row" onSubmit={handleChatSend}>
        <input
          className="form-control"
          placeholder="Ask a department notice question or an academic doubt..."
          value={chatInput}
          onChange={(e) => setChatInput(e.target.value)}
        />
        <button type="submit" className="btn btn-primary">
          Send
        </button>
      </form>
    </div>
  );

  const renderComplaintForm = () => (
    <div className="card">
      <h2>Raise a New Complaint</h2>
      <form className="form-stack" onSubmit={handleComplaintSubmit}>
        <select
          className="form-control"
          value={newCategory}
          onChange={(e) => setNewCategory(e.target.value)}
        >
          <option value="Infrastructure">Infrastructure</option>
          <option value="Academic">Academic</option>
          <option value="Internet / Technical">Internet / Technical</option>
          <option value="Department">Department</option>
        </select>
        <input
          className="form-control"
          placeholder="Location (e.g., Lab 3, Room 204)"
          value={newLocation}
          onChange={(e) => setNewLocation(e.target.value)}
        />
        <textarea
          className="form-control"
          rows="3"
          placeholder="Describe your issue clearly..."
          value={newTitle}
          onChange={(e) => setNewTitle(e.target.value)}
        />
        <button type="submit" className="btn btn-primary">
          Submit Complaint
        </button>
      </form>
    </div>
  );

  const renderComplaintsTable = (allowEdit = false, allowStudentConfirm = false) => (
    <div className="card">
      <h2>{allowEdit ? "Assigned Complaints Queue" : "Complaints & Ticket Status"}</h2>
      <div className="table-wrap">
        <table>
          <thead>
            <tr>
              <th>Ticket ID</th>
              <th>Issue</th>
              <th>Category</th>
              <th>Location</th>
              <th>Priority</th>
              <th>Status</th>
              <th>Assigned To</th>
              {(allowEdit || allowStudentConfirm) && <th>Action</th>}
            </tr>
          </thead>
          <tbody>
            {complaints.map((c) => (
              <tr key={c.id}>
                <td><strong>{c.id}</strong></td>
                <td>{c.title}</td>
                <td>{c.category}</td>
                <td>{c.location}</td>
                <td><span className={getBadgeClass(c.priority)}>{c.priority}</span></td>
                <td><span className={getBadgeClass(c.status)}>{c.status}</span></td>
                <td>{c.assignedTo}</td>
                {allowEdit && (
                  <td>
                    <select
                      className="form-control"
                      value={c.status}
                      onChange={(e) => handleStatusChange(c.id, e.target.value)}
                    >
                      <option value="Assigned">Assigned</option>
                      <option value="In Progress">In Progress</option>
                      <option value="Resolved">Resolved</option>
                      <option value="Overdue">Overdue</option>
                    </select>
                  </td>
                )}
                {allowStudentConfirm && (
                  <td>
                    {c.status === "Resolved" ? (
                      <div style={{ display: "flex", gap: "6px" }}>
                        <button
                          type="button"
                          className="btn-outline selected"
                          onClick={() => handleStatusChange(c.id, "Closed")}
                        >
                          Confirm
                        </button>
                        <button
                          type="button"
                          className="btn-outline"
                          onClick={() => handleStatusChange(c.id, "Reopened")}
                        >
                          Reopen
                        </button>
                      </div>
                    ) : (
                      <span style={{ color: "#94a3b8", fontSize: "12px" }}>Tracking</span>
                    )}
                  </td>
                )}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );

  const renderKnowledgeBase = () => (
    <div className="card">
      <h2>Department Knowledge Base (Approved RAG Documents)</h2>
      {role !== "Student" && (
        <form
          onSubmit={handleDocumentUpload}
          style={{ display: "flex", gap: "10px", marginBottom: "16px", flexWrap: "wrap" }}
        >
          <input
            className="form-control"
            style={{ flex: 1, minWidth: "220px" }}
            placeholder="Document title (e.g., Unit 4 Syllabus PDF)"
            value={docTitle}
            onChange={(e) => setDocTitle(e.target.value)}
          />
          <select
            className="form-control"
            value={docType}
            onChange={(e) => setDocType(e.target.value)}
          >
            <option value="Notice">Notice</option>
            <option value="Syllabus">Syllabus</option>
            <option value="Circular">Circular</option>
            <option value="Notes">Notes</option>
          </select>
          <button type="submit" className="btn btn-primary">
            Upload PDF / DOCX
          </button>
        </form>
      )}
      <div className="table-wrap">
        <table>
          <thead>
            <tr>
              <th>Title</th>
              <th>Type</th>
              <th>Version</th>
              <th>Status</th>
              <th>Uploaded By</th>
            </tr>
          </thead>
          <tbody>
            {documents.map((d) => (
              <tr key={d.id}>
                <td><strong>{d.title}</strong></td>
                <td>{d.type}</td>
                <td>{d.version}</td>
                <td><span className={getBadgeClass(d.status)}>{d.status}</span></td>
                <td>{d.uploadedBy}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );

  return (
    <div className="app-shell">
      <aside className="sidebar">
        <div>
          <div className="brand-box">
            <h2>AIDS Sahayak</h2>
            <p>AI &amp; DS Dept • SNJB COE</p>
          </div>
          <nav className="nav-list">
            {NAV_ITEMS.map((item) => (
              <button
                key={item}
                type="button"
                className={`nav-btn ${activeNav === item ? "active" : ""}`}
                onClick={() => setActiveNav(item)}
              >
                {item}
              </button>
            ))}
          </nav>
        </div>
        <div className="sidebar-footer">
          Active Role: <strong>{role}</strong>
          <div style={{ marginTop: "4px" }}>Filter: {dateRange}</div>
        </div>
      </aside>

      <div className="main-area">
        <header className="topbar">
          <div className="topbar-title">
            <h1>{activeNav}</h1>
            <span className="role-pill">{role} View</span>
          </div>
          <div className="topbar-controls">
            <label>
              Period:
              <select
                value={dateRange}
                onChange={(e) => setDateRange(e.target.value)}
              >
                <option value="Today">Today</option>
                <option value="Last 7 Days">Last 7 Days</option>
                <option value="This Month">This Month</option>
              </select>
            </label>
            <label>
              Role:
              <select value={role} onChange={(e) => setRole(e.target.value)}>
                <option value="HOD">HOD</option>
                <option value="Faculty">Faculty</option>
                <option value="Student">Student</option>
              </select>
            </label>
          </div>
        </header>

        <main className="workspace">
          {activeNav === "Overview" && role === "HOD" && (
            <>
              <div className="kpi-grid">
                <div className="kpi-card">
                  <span>Total Complaints</span>
                  <h3>{complaintStats.total}</h3>
                </div>
                <div className="kpi-card">
                  <span>Pending</span>
                  <h3>{complaintStats.pending}</h3>
                </div>
                <div className="kpi-card">
                  <span>In Progress</span>
                  <h3>{complaintStats.inProgress}</h3>
                </div>
                <div className="kpi-card">
                  <span>Resolved</span>
                  <h3>{complaintStats.resolved}</h3>
                </div>
                <div className="kpi-card">
                  <span>Reopened</span>
                  <h3>{complaintStats.reopened}</h3>
                </div>
                <div className="kpi-card">
                  <span>Overdue</span>
                  <h3 style={{ color: "#dc2626" }}>{complaintStats.overdue}</h3>
                </div>
              </div>

              <div className="grid-2">
                <div className="card">
                  <h2>Complaints by Category</h2>
                  {categoryBreakdown.map((cat) => (
                    <div key={cat.name} className="bar-row">
                      <div className="bar-label">
                        <span>{cat.name}</span>
                        <strong>{cat.count}</strong>
                      </div>
                      <div className="bar-track">
                        <div
                          className="bar-fill"
                          style={{
                            width: `${Math.round((cat.count / complaintStats.total) * 100)}%`,
                            backgroundColor: cat.color,
                          }}
                        />
                      </div>
                    </div>
                  ))}
                </div>

                <div className="card">
                  <h2>Knowledge Agent Intelligence</h2>
                  <div className="kpi-grid" style={{ marginBottom: "12px" }}>
                    <div className="kpi-card">
                      <span>Queries Today</span>
                      <h3>{knowledgeStats.queriesToday}</h3>
                    </div>
                    <div className="kpi-card">
                      <span>Answered</span>
                      <h3>{knowledgeStats.successful}</h3>
                    </div>
                    <div className="kpi-card">
                      <span>Unanswered</span>
                      <h3>{knowledgeStats.unanswered}</h3>
                    </div>
                  </div>
                  <div style={{ fontSize: "13px", fontWeight: 600 }}>Most Asked Topics:</div>
                  <div className="topic-tags">
                    {knowledgeStats.topTopics.map((topic) => (
                      <span key={topic} className="topic-tag">
                        {topic}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              {renderComplaintsTable(true, false)}
            </>
          )}

          {activeNav === "Overview" && role === "Faculty" && (
            <>
              {renderComplaintsTable(true, false)}
              {renderKnowledgeBase()}
            </>
          )}

          {activeNav === "Overview" && role === "Student" && (
            <>
              <div className="grid-2">
                {renderChatWidget()}
                {renderComplaintForm()}
              </div>
              {renderComplaintsTable(false, true)}
            </>
          )}

          {activeNav === "AI Assistant" && renderChatWidget()}

          {activeNav === "Complaints" && (
            <>
              {role === "Student" && renderComplaintForm()}
              {renderComplaintsTable(role !== "Student", role === "Student")}
            </>
          )}

          {activeNav === "Knowledge Base" && renderKnowledgeBase()}

          {activeNav === "Labs & Timetable" && (
            <div className="card">
              <h2>Department Laboratories &amp; Equipment Lookup</h2>
              <div className="table-wrap">
                <table>
                  <thead>
                    <tr>
                      <th>Lab ID</th>
                      <th>Lab Name</th>
                      <th>Location</th>
                      <th>In-Charge</th>
                      <th>Available Equipment</th>
                    </tr>
                  </thead>
                  <tbody>
                    {labRecords.map((lab) => (
                      <tr key={lab.id}>
                        <td><strong>{lab.id}</strong></td>
                        <td>{lab.name}</td>
                        <td>{lab.location}</td>
                        <td>{lab.inCharge}</td>
                        <td>{lab.equipment}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}
        </main>
      </div>
    </div>
  );
};

export default DashboardLayout;
