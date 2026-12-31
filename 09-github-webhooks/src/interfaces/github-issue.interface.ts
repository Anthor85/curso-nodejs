import type { Repository, Sender } from "./github-start.interface";

export interface GitHubIssuePayload {
  action:     string;
  issue:      Issue;
  repository: Repository;
  sender:     Sender;
  status?:    Status;  // solo en "status_changed"
  changes?:   Changes; // solo en acciones que modifican algo
}

export interface Issue {
  url:                        string;
  repository_url:             string;
  labels_url:                 string;
  comments_url:               string;
  events_url:                 string;
  html_url:                   string;
  id:                         number;
  node_id:                    string;
  number:                     number;
  title:                      string;
  user:                       Sender;
  labels:                     any[];
  state:                      string;
  locked:                     boolean;
  assignees:                  Sender[];
  milestone:                  any | null;
  comments:                   number;
  created_at:                 string;
  updated_at:                 string;
  closed_at:                  string | null;
  assignee:                   Sender | null;
  author_association:         string;
  issue_field_values:         any[];
  type:                       any | null;
  active_lock_reason:         string | null;
  sub_issues_summary:         SubIssuesSummary;
  issue_dependencies_summary: IssueDependenciesSummary;
  body:                       string | null;
  reactions:                  Reactions;
  timeline_url:               string;
  performed_via_github_app:   any | null;
  state_reason:               string | null;
  pinned_comment:             any | null;
  status?:                    Status | null;
}

interface Status {
  id:       number;
  name:     string;
  category: string;
}

interface Changes {
  status?: { from: Status | null };
  [key: string]: any;
}

interface SubIssuesSummary {
  total:             number;
  completed:         number;
  percent_completed: number;
}

interface IssueDependenciesSummary {
  blocked_by:       number;
  total_blocked_by: number;
  blocking:         number;
  total_blocking:   number;
}

interface Reactions {
  url:         string;
  total_count: number;
  "+1":        number;
  "-1":        number;
  laugh:       number;
  hooray:      number;
  confused:    number;
  heart:       number;
  rocket:      number;
  eyes:        number;
}
