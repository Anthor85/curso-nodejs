import { GitHubIssuePayload, GitHubStarPayload } from "../../interfaces";

export class GitHubService {
  constructor() {}

  onStar(payload: GitHubStarPayload): string {
    let message: string = "";
    const { action, sender, repository, starred_at } = payload;
    if (starred_at) {
      message = `User ${sender.login} ${action} star on ${repository.full_name}`;
    }

    return message;
  }

  onIssue(payload: GitHubIssuePayload): string {
    let message: string = "";
    const { action, issue, status } = payload;

    if (action === "opened") {
      message = `Issue opened ${issue.title}`;
    } else if (action === "status_changed") {
      switch (issue?.state) {
        case "closed":
          message = `Issue closed ${issue.user.login}`;
          break;
        case "reopened":
          message = `Issue opened ${issue.user.login}`;
          break;
        default:
          message = `Undhandled action for the issue event ${action}`;
      }
    }

    return message;
  }
}
