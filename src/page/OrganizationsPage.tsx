import { Box, Button, Container, Link, Typography } from "@mui/material";
import { useNavigate } from "react-router";

export function OrganizationsPage() {
    const navigate = useNavigate();
    return (
        <Box>
            <Container>
                <span></span><Typography>Organizations involved</Typography>
                <Typography>Invite more people from your organization to participate</Typography>
                <Button onClick={() => navigate("/organizationslist")} >View all</Button>
            </Container>
        </Box>

    )
}