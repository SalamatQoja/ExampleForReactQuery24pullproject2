export interface PullRequest {
    title: string;
    issue_url: string;
    repo_name: string;
    body: string;
    created_at: string;
}

export interface CallbackResponse {
    id: number;
    nickname: string;
    gravatar_id: string;
    github_profile: string;
    contributions_count: number;
    link: string;
    organisations: Organisations[]
    pull_requests: PullRequest[];
}

export interface ProjectRequest {
    description: string;
    github_url: string;
    main_language: string;
}

export interface Users {
    id: number;
    nickname: string;
    gravatar_id: string;
    github_profile: string;
    constributions_count: number;
    link: string;
}

export interface ContributionsRequest {
    title: string;
    issue_url: string;
    repo_name: string;
    body: string;
    user: Users[];
}

export interface ContributionsRequestLoadInf {
    count: number;
    total_pages: number;
}

export interface UsersRequest {
    id: number;
    nickname: string;
    gravatar_id: string;
    github_profile: string;
    constributions_count: number;
    link: string;
    organisations: Organisations[]
    users: UsersRequest[];

}

export interface Organisations {
    login: string;
    avatar_url: string;
    link: string;
}

export interface OrganisationsRequestLoadInf {
    login: string;
    avatar_url: string;
    link: string;
    users: [
        {
            id: number;
            nickname: string;
            gravatar_id: string;
            github_profile: string;
            contributions_count: number;
            link: string;
            organisations: Organisations[];
        }
    ]
}

