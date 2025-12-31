import { Box, Button, Card, Container, Typography } from "@mui/material";
import picture from "../img/24-pr.png";
import picture2 from "../img/images (1).jpg";
import gift from "../img/gift.jpg";
import involve from "../img/involve3.jpg";
import profile from "../img/image5.png";
import router from "../img/router.webp"
import question from "../img/question.jpg"
import "../index.css";
import { lightBlue, grey } from "@mui/material/colors";
import { Link } from "react-router";
// import "@fontsource/roboto"; // Defaults to weight 400
import "@fontsource/roboto/400.css"; // Specify weight
import "@fontsource/roboto/400-italic.css";
import GitHubIcon from '@mui/icons-material/GitHub';
import { FeatureProject } from "./Featured";
import ContributosPage from "./Contributors";
import { OrganizationsPage } from "./OrganizationsPage";

export function MainPage() {
    const color1 = lightBlue[50];
    const color2 = lightBlue[900];
    const color3 = grey[100];
    const color4 = lightBlue[700];
    return (
        <Box sx={{ display: "flex", flexDirection: "column", gap: 6 }}>
            <Container sx={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 3, width: 800, margin: "auto", pt: 5 }}>
                <img src={picture} alt="picture" style={{ width: 180 }} />
                <Typography sx={{ fontSize: "2.6em", color: "white", fontWeight: 600, letterSpacing: 7.4 }}>24 P[ULL] <span style={{ fontWeight: 10, color: "thistle", letterSpacing: 7.4 }}>R[EQUEST]S</span></Typography>
                <Typography sx={{ color: "white", fontWeight: 500, fontSize: "1.11em", letterSpacing: 2.4 }}>GIVING BACK TO OPEN SOURCE FOR THE HOLIDAYS</Typography>
            </Container>
            <Card sx={{ display: "flex", flexDirection: "column", width: 1200, backgroundColor: "white", margin: "auto" }}>
                <Container>
                    <Typography sx={{ textAlign: "center", fontSize: "2.1em", fontWeight: 800, pt: 4 }}>Happy Holidays!</Typography>
                    <img src={picture2} alt="picture" width={590} height={600} style={{ marginLeft: 200 }} />
                    <Container sx={{ backgroundColor: color1, display: "flex", flexDirection: "column", gap: 2.6, width: 1130, paddingTop: 2.5, marginTop: 2, pb: 3 }}>
                        <Container sx={{ display: "flex", flexDirection: "column", gap: 1, marginLeft: -3.2 }}>
                            <Typography sx={{ fontSize: "1.7em", textAlign: "start", fontWeight: 800, color: color2, letterSpacing: 1 }}>24 Pull Requests is finished for 2025</Typography>
                            <Typography sx={{ color: color2, letterSpacing: 0.5 }}>In 2025, over 24 days, 2 contributors submitted 2 contributions to 2 different open source project</Typography>
                            <Typography sx={{ color: color2, letterSpacing: 0.5 }}>Happy Holidays and see you all next when we do it all again!</Typography>
                        </Container>
                        <Container className="border1"></Container>
                        <Container sx={{ display: "flex", flexDirection: "column", gap: 1, marginLeft: -3.2 }}>
                            <Typography color={color2} letterSpacing={0.5}>Want to help out with open source projects in the meantine? Check out these other great initiatives:</Typography>
                            <Link to="https://www.codetriage.com" style={{ color: "red", fontWeight: 600, letterSpacing: 0.6, textDecoration: 0 }}>CodeTriage</Link>
                            <Typography color={color2} letterSpacing={0.6} lineHeight={2.1}>Give back to open source, one issue at a atime, with CodeTriage.You'll get one issue from your favorite repo per dat to help you dig deeper, learn more, and stay with the code you rely on </Typography>
                            <Link to="https://gauger.io/contrib" style={{ color: "red", fontWeight: 600, fontSize: "1em", textDecoration: 0, letterSpacing: 0.7 }}>Contrib</Link>
                            <Typography color={color2} letterSpacing={0.7}>Browse open source projects with issues for beginners.</Typography>
                            <Link to="https://www.ovio.org/projects" style={{ color: "red", fontSize: "1em", fontWeight: 600, letterSpacing: 0.7, textDecoration: 0 }}>Ovio.org</Link>
                            <Typography color={color2} letterSpacing={0.7}>Easily filter through issues across 800+ contributor friendly projects and get curated recommendations.</Typography>
                        </Container>
                        <Container className="border1"></Container>
                        <Typography color={color2}>See you on <span style={{ fontWeight: 600 }}>December 1st, 2026,</span> Happy Hacking!</Typography>
                    </Container>
                </Container>
                <Container sx={{ display: 'flex', flexDirection: "column", pt: 3 }}>
                    <Container sx={{display: "flex", flexDirection: "row", }}>
                        <Container sx={{ width: 400, height: 400, margin: "auto", display: "flex", flexDirection: "column", alignItems: "center", gap: 2 }}>
                            <img src={gift} alt="picture" width={130} height={120} className="gift" />
                            <Typography fontWeight={600} textAlign="center">'TIS THE SEASON</Typography>
                            <Typography sx={{ textAlign: "center" }}>You've been benefiting from the use of open source projects all year.Now is the time to say thanks to the maintainers of those projects, and little bridy tels me that they receiving contributions</Typography>
                        </Container>
                        <Container sx={{ width: 400, height: 400, margin: "auto", display: "flex", flexDirection: "column", alignItems: "center", gap: 2 }}>
                            <img src={involve} alt="picture" width={180} height={120} className="img3" />
                            <Typography fontWeight={800}>GET INVOLVED</Typography>
                            <Typography textAlign="center">There are lots of ways to get involved in an open source project:improving docs, designs or existing code, supporting other users, fixing, replicating or triaging issues and bags, or adding missing features.</Typography>
                            <Typography>New to open source? <Link to="https://24pullrequest.com/contributing" style={{ color: "red", textDecoration: 0 }}>Here's our primer.</Link></Typography>
                        </Container>
                        <Container sx={{ width: 400, height: 305, margin: "auto", display: "flex", flexDirection: "column", alignItems: "center", gap: 2 }}>
                            <img src={profile} alt="picture" width={130} height={70} />
                            <Typography fontWeight={800} textAlign="center">BUILD YOUR PROFILE</Typography>
                            <Typography textAlign="center">Contributing to open source projects is also a great way to build your profile in the community and improve your CV. </Typography>
                            <Typography textAlign="center">It's really too get started.Even small contributions can be really valuable to a project</Typography>
                        </Container>
                    </Container>
                    <Link to=""style={{width:230, height:45, backgroundColor:'red', margin: "auto", textDecoration: 0, color: "white",
                         textAlign: "center", fontSize: "1.1em", paddingTop:12, fontWeight: 600}}><GitHubIcon sx={{ color: "white", backgroundColor: "red" }}className="icons" />Log in with GitHup</Link>
                </Container>
                <Container sx={{ backgroundColor: color3, pb: 4, marginTop: 13 }}>
                    <img src={router} alt="picture" width={60} height={60} className="img6" style={{ position: "absolute", left: 350, top: 2080 }} />
                    <img src={question} alt="pircture" width={60} height={60} className="img6" style={{ position: "absolute", left: 730, top: 2080 }} />
                    <Container sx={{ width: 820, display: "flex", flexDirection: "row", pt: 7, justifyContent: "space-between", marginLeft: -3.5 }}>
                        <Container sx={{ width: 380, display: "flex", flexDirection: "column", gap: 2 }}>
                            <Typography fontWeight={600} textAlign="center">Events</Typography>
                            <Typography textAlign="center" lineHeight={1.5} fontSize="1.05em">This year we are encouraging organisers around the world to hold 24 Pull Request hack events.Get involved this holiday season</Typography>
                            <Container sx={{ width: 280, display: "flex", flexDirection: "row", gap: 0.7, alignItems: "center" }}>
                                <Link to=""  style={{ padding: 10,border:1,backgroundColor: color4, color: "white",
                                    fontSize: 13,borderRadius:4, textDecoration: 0,textAlign: "center" }}>View events</Link>
                                <Link to=""  style={{padding:10, textDecoration: 0,border: 1,fontSize: 13, backgroundColor: "white", color: "black" }}>Host an event</Link>
                            </Container>
                        </Container>
                        <Container sx={{ width: 380, display: "flex", flexDirection: "column", gap: 2 }}>
                            <Typography fontWeight={600} textAlign="center">Questions & Answers</Typography>
                            <Typography textAlign="center">Join the chat on Gitter, <Link to="https://app.gitter.im/#/room/#24pullrequest_24pullrequest:gitter.im" style={{ color: "red", letterSpacing: 1, textDecoration: 0 }}>24pullrequest/24pullrequest</Link></Typography>
                        </Container>
                    </Container>
                </Container>
            </Card>
            <FeatureProject/>
            <ContributosPage/>
            <OrganizationsPage/>
        </Box>
    )
};