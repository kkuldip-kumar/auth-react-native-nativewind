import {
  View,
  Text
} from "react-native";


interface Ticket {
  id: string;
  movieTitle: string;
  hall: string;
  date: string;
  time: string;
  seats: string[];
  totalAmount: number;
  status: "upcoming" | "completed";
  format: string;
}

const MOCK_TICKETS: Ticket[] = [
  {
    id: "t1",
    movieTitle: "Avengers: Doomsday",
    hall: "IMAX Hall 1",
    date: "June 5, 2025",
    time: "7:00 PM",
    seats: ["D4", "D5", "D6"],
    totalAmount: 1440,
    status: "upcoming",
    format: "IMAX 3D",
  },
  {
    id: "t2",
    movieTitle: "Interstellar: Odyssey",
    hall: "Hall 2",
    date: "May 28, 2025",
    time: "4:30 PM",
    seats: ["F7", "F8"],
    totalAmount: 520,
    status: "completed",
    format: "2D",
  },
];

function TicketCard({ ticket }: { ticket: Ticket }) {
  return (
    <View className="bg-background rounded-lg p-4">
      <Text className="text-foreground text-lg font-bold">{ticket.movieTitle}</Text>
    </View>
  );
}

export default function TicketsScreen() {
  return (
    <View className="flex-1 bg-background px-4 pt-10">
      <Text className="text-2xl font-bold text-foreground">
        Tickets
      </Text>
    </View>
  );
}